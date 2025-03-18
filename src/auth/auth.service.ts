import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as argon2 from 'argon2';
import { randomBytes } from 'crypto';
import { Model } from 'mongoose';
import { FilterDto } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import {
  Role,
  RolesDocument,
} from 'src/role-permission/roles/schemas/roles.schema';
import { RecaptchaService } from '../recaptcha/recaptcha.service';
import { authRepository } from './auth.repository';
import { LoginDto } from './dto/login.dto';
import { SignupDto, SignupResponseDto } from './dto/signup.dto';
import { UpdateUserDto } from './dto/update-user-dto';
import { Admin } from './schemas/admin.schema';

const ARGON2_MEM = 1024; // Reduced memory cost to 1024 KiB (1 MiB)
const SALT_LENGTH = 16;

@Injectable()
export class AuthService {
  private readonly passwordExpiry: string;
  private readonly passwordSecret: string;
  private readonly feBaseUrl: string;
  private readonly passwordResetSecret: string;
  private readonly passwordResetExpiry: string;

  constructor(
    @InjectModel(Admin.name) private readonly adminModel: Model<Admin>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly genericrepository: authRepository,
    private readonly recaptchaService: RecaptchaService,
    @InjectModel(Role.name)
    private readonly rolesModel: Model<RolesDocument>,
    private readonly paginationService: PaginationService,
  ) {
    this.passwordExpiry = this.configService.get<string>('PASSWORD_EXPIRY');
    this.passwordSecret = this.configService.get<string>('PASSWORD_SECRET');
    this.passwordResetSecret = this.configService.get<string>(
      'PASSWORD_RESET_SECRET',
    );
    this.passwordResetExpiry = this.configService.get<string>(
      'PASSWORD_RESET_EXPIRY',
    );
  }

  async login(loginDto: LoginDto) {
    const { email, password, recaptchaToken } = loginDto;

    // Verify the reCAPTCHA token (Uncomment if needed)
    // const isRecaptchaValid = await this.recaptchaService.verifyToken(recaptchaToken);
    // if (!isRecaptchaValid) {
    //     throw new UnauthorizedException('reCAPTCHA validation failed');
    // }

    const admin = await this.adminModel.findOne({ email }).exec();
    if (!admin || !(await argon2.verify(admin.password, password))) {
      throw new UnauthorizedException(
        'Login failed, please check your credentials.',
      );
    }

    const roleIds = admin.roles || [];

    // Fetch roles along with populated projects and their workspace
    const roles = await this.rolesModel
      .find({ _id: { $in: roleIds } })
      .populate({
        path: 'projects',
        populate: { path: 'workspace' },
      })
      .exec();

    // Extract permissions
    const availablePermissions = this.extractPermissions(roles);

    // Extract projects organized by workspaces
    const availableProjects = this.extractProjects(roles);

    const token = await this.generateJwtToken(admin);

    return {
      token,
      id: admin._id.toString(),
      availablePermissions,
      availableProjects,
    };
  }

  async signup(signupDto: SignupDto): Promise<SignupResponseDto> {
    const { name, email, password, roles, isActive } = signupDto;

    const existingAdmin = await this.adminModel.findOne({ email });
    if (existingAdmin) {
      throw new BadRequestException('Admin with this email already exists.');
    }

    // Fetch the roles based on the role names provided in the DTO
    const roleDocuments = await this.rolesModel.find({
      roleName: { $in: roles },
    });

    // If the role is not found, throw an error
    if (!roleDocuments.length) {
      throw new BadRequestException(
        `One or more roles not found: ${roles.join(', ')}`,
      );
    }
    const roleIds = roleDocuments.map((role) => role._id);

    const salt = randomBytes(SALT_LENGTH);
    const hashedPassword = await argon2.hash(password, {
      salt,
      timeCost: 3,
      memoryCost: ARGON2_MEM,
      parallelism: 1,
    });

    const currentTimeInMs = Date.now();
    const newAdmin = new this.adminModel({
      name,
      email,
      password: hashedPassword,
      roles: roleIds,
      isActive,
      password_updatedAt: currentTimeInMs,
    });

    const savedAdmin = await newAdmin.save();
    const token = await this.generateJwtToken(savedAdmin);

    return { token, id: savedAdmin._id.toString() };
  }

  async findAll(page = 1, limit = 15, filter: FilterDto) {
    return this.paginationService.paginate(
      this.adminModel,
      page,
      limit,
      filter,
      undefined,
      undefined,
      'Admin',
    );
  }

  async update(
    userId: string,
    updateUserDto: UpdateUserDto,
  ): Promise<{ success: boolean; message: string }> {
    const updatedFields: any = updateUserDto;
    // Fetch the existing user
    const existingUser = await this.adminModel.findById(userId);
    if (!existingUser) {
      throw new NotFoundException(`User with ID "${userId}" not found`);
    }

    // Handle email uniqueness
    if (updateUserDto.email && updateUserDto.email !== existingUser.email) {
      const emailExists = await this.adminModel.findOne({
        email: updateUserDto.email,
      });
      if (emailExists) {
        throw new BadRequestException('Email already in use');
      }
      updatedFields.email = updateUserDto.email;
    }

    // Update roles if provided
    if (updateUserDto.roles) {
      const roleDocuments = await this.rolesModel.find({
        roleName: { $in: updateUserDto.roles },
      });

      if (roleDocuments.length !== updateUserDto.roles.length) {
        const missingRoles = updateUserDto.roles.filter(
          (role) => !roleDocuments.find((r) => r.roleName === role),
        );
        throw new BadRequestException(
          `Roles not found: ${missingRoles.join(', ')}`,
        );
      }

      updatedFields.roles = roleDocuments.map((role) => role._id); // Map to ObjectIds
    }

    // Handle password updates securely
    if (updateUserDto.password) {
      const hashedPassword = await argon2.hash(updateUserDto.password, {
        salt: randomBytes(SALT_LENGTH),
        timeCost: 3,
        memoryCost: ARGON2_MEM,
        parallelism: 1,
      });
      updatedFields.password = hashedPassword;
      updatedFields.passwordUpdatedAt = new Date();
    }

    // Update user data
    await this.adminModel.findByIdAndUpdate(userId, updatedFields, {
      new: true,
    });

    return {
      success: true,
      message: 'User updated successfully!',
    };
  }

  async findAdminByRoleId(id: string) {
    const adminsWithRole = await this.genericrepository.findAdminByRoleId(id);
    return adminsWithRole[0] ? false : true;
  }

  private async generateJwtToken(admin): Promise<string> {
    const payload = {
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      roleIds: admin.roles,
    };

    return this.jwtService.signAsync(payload, {
      secret: this.passwordSecret,
      expiresIn: this.passwordExpiry,
    });
  }

  // Extract permissions from roles
  private extractPermissions(roles: any[]): Record<string, any> {
    return roles.reduce((acc, role) => {
      for (const [moduleId, actionIds] of Object.entries(role.permissions)) {
        acc[moduleId] = actionIds;
      }
      return acc;
    }, {});
  }

  // Extract unique projects and organize them by workspace
  private extractProjects(roles: any[]): any[] {
    const projectSet = new Map<string, any>(); // Track unique projects by _id

    for (const role of roles) {
      for (const project of role.projects || []) {
        const projectId = (project as any)._id.toString();
        if (!projectSet.has(projectId)) {
          projectSet.set(projectId, project);
        }
      }
    }

    const uniqueProjects = Array.from(projectSet.values());

    // Organize unique projects under their respective workspaces
    const workspaceMap = new Map();
    for (const project of uniqueProjects) {
      if (!project.workspace) continue; // Ensure project has a workspace

      const workspaceId = (project.workspace as any)._id.toString();
      if (!workspaceMap.has(workspaceId)) {
        workspaceMap.set(workspaceId, {
          workspaceId,
          workspaceName: project.workspace.name, // Store workspace name
          projects: [],
        });
      }

      workspaceMap.get(workspaceId).projects.push({
        projectId: (project as any)._id?.toString(),
        projectName: project.name,
        projectCode: project.code,
        lastUpdated: (project as any).updatedAt?.toISOString() || null,
      });
    }

    return [...workspaceMap.values()];
  }
}
