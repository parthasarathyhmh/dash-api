import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as argon2 from 'argon2';
import { randomBytes } from 'crypto';
import { FilterQuery, Model } from 'mongoose';
import {
  Role,
  RolesDocument,
} from 'src/role-permission/roles/schemas/roles.schema';
import { RecaptchaService } from '../recaptcha/recaptcha.service';
import { authRepository } from './auth.repository';
import { LoginDto } from './dto/login.dto';
import { SignupDto } from './dto/signup.dto';
import { Admin, AdminDocument } from './schemas/admin.schema';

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
    // Verify the reCAPTCHA token
    const isRecaptchaValid = await this.recaptchaService.verifyToken(
      recaptchaToken,
    );
    if (!isRecaptchaValid) {
      throw new UnauthorizedException('reCAPTCHA validation failed');
    }

    const admin = await this.adminModel.findOne({ email }).exec();

    if (!admin || !(await argon2.verify(admin.password, password))) {
      throw new UnauthorizedException(
        'Login failed, please check your credentials.',
      );
    }
    const payload = {
      _id: admin._id,
      email: admin.email,
      role: admin.role,
    };

    const token = await this.jwtService.signAsync(payload, {
      secret: this.passwordSecret,
      expiresIn: this.passwordExpiry,
    });
    return { token, id: admin._id.toString() };
  }

  async signup(signupDto: SignupDto): Promise<{ token: string; id: string }> {
    const { email, password, role, status } = signupDto;

    const existingAdmin = await this.adminModel.findOne({ email });
    if (existingAdmin) {
      throw new BadRequestException('Admin with this email already exists.');
    }

    const roles = await this.rolesModel.findOne({ roleName: role });

    // If the role is not found, throw an error
    if (!roles) {
      throw new BadRequestException(`Role "${role}" not found`);
    }

    const salt = randomBytes(SALT_LENGTH);
    const hashedPassword = await argon2.hash(password, {
      salt,
      timeCost: 3,
      memoryCost: ARGON2_MEM,
      parallelism: 1,
    });

    const currentTimeInMs = Date.now();
    const newAdmin = new this.adminModel({
      email,
      password: hashedPassword,
      role: roles._id,
      status,
      password_updatedAt: currentTimeInMs,
    });

    const savedAdmin = await newAdmin.save();

    const payload = {
      _id: savedAdmin._id,
      email: savedAdmin.email,
      role: savedAdmin.role,
    };

    const token = await this.jwtService.signAsync(payload, {
      secret: this.passwordSecret,
      expiresIn: this.passwordExpiry,
    });

    return { token, id: savedAdmin._id.toString() };
  }

  async getProfile(userData) {
    const adminData = await this.adminModel
      .findById(userData._id)
      .populate({
        path: 'role',
      })
      .select('-password')
      .exec();
    return {
      userData: adminData,
    };
  }

  async findAll(
    page: number,
    perPage: number,
    skip: number,
    sortField: string,
    sortOrder: 'ascend' | 'descend',
    email?: string,
  ): Promise<any> {
    try {
      const options = {
        skip,
        limit: perPage,
        lean: true,
      };

      // Build query
      let query: FilterQuery<AdminDocument> = {};
      if (email) {
        query = {
          email: new RegExp(email, 'i'),
        };
      }
      const getAllRecords = await this.genericrepository.findAllPaginated(
        page,
        query,
        options,
        undefined,
        sortField,
        sortOrder,
      );
      // Remove the password field from each record
      const sanitizedRecords = getAllRecords.data.map((record) => {
        const { password, ...rest } = record; // Exclude password
        return rest;
      });

      // Return sanitized records with metadata
      return {
        ...getAllRecords,
        data: sanitizedRecords,
      };
    } catch (error) {
      // Error handling
      throw new HttpException(
        {
          message: 'Internal server error!',
          stack: error.stack,
          name: error.name,
          status: 'fail',
          err: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findAdminByRoleId(id: string) {
    const adminsWithRole = await this.genericrepository.findAdminByRoleId(id);
    return adminsWithRole[0] ? false : true;
  }

  // async getCurrentUserRoleName(id: string) {
  //   const adminData = await this.adminModel
  //     .findById(id)
  //     .populate({
  //       path: 'role',
  //     })
  //     .select('-password')
  //     .exec();

  //   return {
  //     rolename:
  //       adminData.role && adminData.role.roleName
  //         ? adminData.role.roleName
  //         : '',
  //   };
  // }

  // async forgetPassword(forgetPasswordDto: ForgetPasswordDto) {
  //   const email = forgetPasswordDto.email;
  //   const [adminUser] = await Promise.all([
  //     this.adminModel.findOne({ email: email }).exec(),
  //   ]);
  //   if (!adminUser)
  //     throw new ForbiddenException({
  //       message: 'Entered email is not exist or registered with us.',
  //     });

  //   const token = await this.jwtService.signAsync(
  //     { id: adminUser._id },
  //     { secret: this.passwordResetSecret, expiresIn: this.passwordResetExpiry },
  //   );

  //   const hash = createHash('sha256').update(token).digest('hex');

  //   await this.adminModel
  //     .updateOne(
  //       { _id: adminUser._id },
  //       { $set: { password_reset_sent: true, password_reset_hash: hash } },
  //     )
  //     .exec();

  //   const urlWithToken = `${this.feBaseUrl}/account/reset/${token}`;
  //   const subject = 'Reset Password Confirmation';
  //   const resetPasswordEmailContent = await this.resetPasswordEmailContent(
  //     urlWithToken,
  //   );
  //   this.communicationService.sendMail(
  //     email,
  //     subject,
  //     resetPasswordEmailContent,
  //   );
  //   return {
  //     message: 'Password reset link sent',
  //   };
  // }

  // async resetPassword(resetPasswordDto: ResetPasswordDto) {
  //   const { token, password, confirmPassword } = resetPasswordDto;
  //   console.log(token);
  //   console.log(this.passwordResetSecret + '  => ' + this.passwordResetExpiry);
  //   let validated;
  //   try {
  //     validated = this.jwtService.verify(token, {
  //       secret: this.passwordResetSecret,
  //     });
  //   } catch ($e) {
  //     throw new UnauthorizedException({
  //       message: 'Reset Password Link or Token is invalid or expired',
  //     });
  //   }

  //   if (!validated) throw new UnauthorizedException();

  //   const [adminUser] = await Promise.all([
  //     this.adminModel.findById(validated.id).exec(),
  //   ]);

  //   if (!adminUser) throw new UnauthorizedException();

  //   const tokenHash = createHash('sha256').update(token).digest('hex');
  //   const isLastToken = tokenHash === adminUser.passwordResetHash;
  //   if (!adminUser.passwordResetSent || !isLastToken) {
  //     // we stop the reset
  //     throw new UnauthorizedException();
  //   }

  //   if (password != confirmPassword) {
  //     throw new BadRequestException({
  //       message: 'Password and confirm password not matched',
  //     });
  //   }

  //   if (
  //     adminUser.passwordUpdatedAt &&
  //     Date.now() - adminUser.passwordUpdatedAt < 36e5
  //   )
  //     throw new BadRequestException({
  //       message:
  //         'The password cannot be changed within 1 hour after the last password change. Contact customer service if you require urgent help.',
  //     });

  //   const salt = randomBytes(SALT_LENGTH);
  //   const hashedPassword = await argon2.hash(password, {
  //     salt,
  //     timeCost: 3,
  //     memoryCost: ARGON2_MEM,
  //     parallelism: 1,
  //   });
  //   if (hashedPassword) {
  //     const currentTimeInMs = Date.now();
  //     await this.adminModel.updateOne(
  //       { _id: validated.id },
  //       {
  //         $set: {
  //           password_reset_sent: false,
  //           password: hashedPassword,
  //           password_updatedAt: currentTimeInMs,
  //         },
  //       },
  //     );
  //     return { message: 'Password updated successfully' };
  //   }
  //   throw new UnauthorizedException();
  // }

  // async resetPasswordEmailContent(urlWithToken: string) {
  //   const content = `
  //   <p class="greeting">Hi</p>
  //   <p>There was recently a request to change the password for your account.</p>
  //   <p>If you requested this change, set a new password here:</p>
  //   <p><a href="${urlWithToken}">Click here to reset your password</a></p>
  //   <p>If you did not make this request, you can ignore this email and your password will remain the same.</p>
  //   <p>Thank You</p>`;
  //   return content;
  // }
}
