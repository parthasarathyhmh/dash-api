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
import { CONFIG } from 'src/config/constants';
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

  async create(request: RolesCreateDto): Promise<Role> {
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
    const paginatedRoles = await this.paginationService.paginate(
      this.rolesModel,
      page,
      limit,
      filter,
    );

    const moduleNames = Object.fromEntries(
      Object.entries(CONFIG.MODULES).map(([key, value]) => [value, key]),
    );

    const actionNames = Object.fromEntries(
      Object.entries(CONFIG.ACTIONS).map(([key, value]) => [value, key]),
    );

    // Transform roles' permissions from IDs to names
    paginatedRoles.items = paginatedRoles.items.map((role) => {
      role.permissions = Object.entries(role.permissions).reduce(
        (acc, [moduleId, actionIds]) => {
          const moduleIdNumber = Number(moduleId); // Convert key back to number
          const moduleName = moduleNames[moduleIdNumber] || 'Unknown Module';

          // Convert action IDs to action names using the config mapping
          const actionNamesMapped = actionIds.map(
            (actionId) => actionNames[actionId] || 'Unknown Action',
          );

          acc[moduleName] = actionNamesMapped;
          return acc;
        },
        {} as Record<string, string[]>,
      );
      return role;
    });

    return paginatedRoles;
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

    // Create action mapping dynamically from CONFIG
    const actionNames = Object.fromEntries(
      Object.entries(CONFIG.ACTIONS).map(([key, value]) => [key, value]),
    );

    // Create module mapping dynamically from CONFIG
    const moduleNames = Object.fromEntries(
      Object.entries(CONFIG.MODULES).map(([key, value]) => [key, value]),
    );

    for (const permission of permissions) {
      const moduleId = moduleNames[permission.moduleName];

      if (!moduleId) {
        throw new BadRequestException(
          `Module "${permission.moduleName}" not found in config.`,
        );
      }

      const actions = permission.actions.map((actionName: string) => {
        const action = actionNames[actionName];
        if (!action) {
          throw new BadRequestException(`Invalid action: ${actionName}`);
        }
        return action;
      });

      loadedPermissions[moduleId] = actions;
    }

    return loadedPermissions;
  }
}
