import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthService } from 'src/auth/auth.service';
import { Admin, AdminDocument } from 'src/auth/schemas/admin.schema';
import { CONFIG } from 'src/common/config/constants';
import { FilterDto } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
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
      projects: request.projects,
    };

    const newRole = new this.rolesModel(createPayload);
    return newRole.save();
  }

  async findAll(page = 1, limit = 15, filter: FilterDto) {
    try {
      const skip = (page - 1) * limit;

      const query: any = {};

      if (filter.search) {
        Object.entries(filter.search).forEach(([key, value]) => {
          query[key] = { $regex: value, $options: 'i' };
        });
      }

      // Apply exact field filters if provided
      if (filter.filters) {
        Object.assign(query, filter.filters);
      }

      // Fetch total count before applying pagination
      const totalCount = await this.rolesModel.countDocuments(query);

      // Fetch roles with filters & sorting
      const roles = await this.rolesModel
        .find(query)
        .sort({
          [filter.sortField || 'createdAt']:
            filter.sortOrder === 'DESC' ? -1 : 1,
        })
        .skip(skip)
        .limit(limit)
        .exec();

      const moduleNames = Object.fromEntries(
        Object.values(CONFIG.MODULES).map((module) => [module.id, module.name]),
      );

      const actionNames = Object.fromEntries(
        Object.entries(CONFIG.ACTIONS).map(([key, value]) => [value, key]),
      );

      const output = [];

      // Iterate over each role
      roles.forEach((role) => {
        const transformedPermissions = {};

        // Convert permissions from module ID → module name & action IDs → action names
        for (const [moduleId, actionIds] of Object.entries(role.permissions)) {
          const moduleName = moduleNames[moduleId] || 'Unknown Module';
          const actionNamesMapped = actionIds.map(
            (actionId) => actionNames[actionId] || 'Unknown Action',
          );

          transformedPermissions[moduleName] = actionNamesMapped;
        }

        // Generate multiple entries, one per module
        for (const [moduleName, actions] of Object.entries(
          transformedPermissions,
        )) {
          output.push({
            _id: role._id,
            roleName: role.roleName,
            module: moduleName,
            permissions: Array.isArray(actions) ? actions.join(', ') : '', // Convert array to string
            actualPermission: transformedPermissions,
          });
        }
      });

      // Build paginated response
      return {
        items: output,
        pages: {
          currentPage: page,
          totalPages: Math.ceil(totalCount / limit),
          count: totalCount,
          limit: limit,
          offset: skip,
        },
      };
    } catch (error) {
      throw new NotFoundException('Error fetching roles:', error);
    }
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
      projects: request.projects,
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

  async getProfile(roleId: any) {
    const adminData = await this.rolesModel.findById(roleId).exec();
    if (adminData) {
      return adminData;
    }

    return { userData: null }; // Handle the case when adminData is null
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
      Object.values(CONFIG.MODULES).map((module) => [module.name, module.id]),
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
