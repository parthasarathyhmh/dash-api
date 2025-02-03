import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthService } from 'src/auth/auth.service';
import { Admin, AdminDocument } from 'src/auth/schemas/admin.schema';
import { FilterDto } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CONFIG } from 'src/utils/constants';
import { Modules, ModulesDocument } from '../modules/schemas/modules.schema';
import { RolesCreateDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role, RolesDocument } from './schemas/roles.schema';

@Injectable()
export class RolesService {
  constructor(
    @InjectModel(Admin.name)
    private readonly adminModel: Model<AdminDocument>,
    private readonly authService: AuthService,
    @InjectModel(Modules.name)
    private readonly modulesModel: Model<ModulesDocument>,
    @InjectModel(Role.name)
    private readonly rolesModel: Model<RolesDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(request: RolesCreateDto): Promise<any> {
    const existingRole = await this.rolesModel
      .findOne({ roleName: request.roleName })
      .exec();

    if (existingRole) {
      throw new BadRequestException({
        message: `Role name "${request.roleName}" already exists.`,
      });
    }
    const loadedPermissions = await this.processPermissions(
      request.permissions,
    );
    const createPayload = {
      roleName: request.roleName,
      permissions: loadedPermissions,
    };

    const newRole = new this.rolesModel(createPayload);
    return newRole.save();
  }

  async findAll(page = 1, limit = 15, filter: FilterDto) {
    return this.paginationService.paginate(
      this.rolesModel,
      page,
      limit,
      filter,
    );
  }

  async update(id: string, request: UpdateRoleDto): Promise<any> {
    const existingRole = await this.rolesModel
      .findOne({ roleName: request.roleName, _id: { $ne: id } })
      .exec();

    if (existingRole) {
      throw new BadRequestException({
        message: `Role name "${request.roleName}" already exists.`,
      });
    }

    const loadedPermissions = await this.processPermissions(
      request.permissions,
    );
    const updatePayload = {
      roleName: request.roleName,
      permissions: loadedPermissions,
    };
    const update = await this.rolesModel.findByIdAndUpdate(id, updatePayload, {
      new: true,
    });
    if (!update) {
      throw new NotFoundException(`Role not found`);
    }

    return {
      message: 'Roles update successfully!',
      update,
    };
  }

  async delete(id: string): Promise<any> {
    const canDeleteRole = await this.authService.findAdminByRoleId(id);

    if (!canDeleteRole) {
      throw new NotFoundException(`Role is associated with Admin/s.`);
    }

    const role = await this.rolesModel.findByIdAndDelete(id).exec();
    if (!role) {
      throw new NotFoundException(`Role with ID '${id}' not found.`);
    }

    return {
      success: true,
      message: `Role deleted successfully!`,
    };
  }

  async getProfile(userData: any) {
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

  private async processPermissions(
    permissions: any[],
  ): Promise<Record<string, string[]>> {
    const loadedPermissions: Record<string, string[]> = {};

    const actionNames = {
      CREATE: CONFIG.ACTIONS.CREATE,
      READ: CONFIG.ACTIONS.READ,
      UPDATE: CONFIG.ACTIONS.UPDATE,
      DELETE: CONFIG.ACTIONS.DELETE,
      MANAGE: CONFIG.ACTIONS.MANAGE,
    };

    for (const permission of permissions) {
      const module = await this.modulesModel
        .findOne({ moduleName: permission.moduleName })
        .exec();

      if (!module) {
        throw new BadRequestException(
          `Module "${permission.moduleName}" not found.`,
        );
      }

      const actions = permission.actions.map((actionName: string) => {
        const action = actionNames[actionName];
        if (!action) {
          throw new BadRequestException(`Invalid action: ${actionName}`);
        }
        return action;
      });

      loadedPermissions[module.id] = actions;
    }

    return loadedPermissions;
  }
}
