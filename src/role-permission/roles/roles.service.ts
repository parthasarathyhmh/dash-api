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
      const result = await this.paginationService.paginate(
        this.rolesModel,
        undefined,
        undefined,
        filter,
        undefined,
        undefined,
        'Roles',
      );

      const rolesWithProjectNames = result.items;

      // fetch project names for all roles
      const roles = await Promise.all(
        rolesWithProjectNames.map(async (role: any) => {
          const projectNames = await this.getProjectNames(role._id);
          return {
            ...role,
            projectNames,
          };
        }),
      );

      const moduleNames = Object.fromEntries(
        Object.values(CONFIG.MODULES).map((module) => [module.id, module.name]),
      );

      const actionNames = Object.fromEntries(
        Object.entries(CONFIG.ACTIONS).map(([key, value]) => [value, key]),
      );

      let output = [];

      roles.forEach((role: any) => {
        const transformedPermissions: any = {};

        // Convert permissions from module ID → module name & action IDs → action names
        for (const [moduleId, actionIds] of Object.entries(
          role.permissions || {},
        )) {
          const moduleName = moduleNames[moduleId] || 'Unknown Module';
          const actionNamesMapped = (actionIds as any[]).map(
            (actionId: any) => actionNames[actionId] || 'Unknown Action',
          );
          transformedPermissions[moduleName] = actionNamesMapped;
        }

        // Ensure `projects` is an object
        const project: any = role.projects || {};
        const workspace: any = project.workspace || {};
        const projectName = project?.name || 'Unknown Project';

        // Iterate over transformed permissions
        for (const [moduleName, actions] of Object.entries(
          transformedPermissions,
        )) {
          output.push({
            roleId: role._id,
            roleName: role.roleName,
            module: moduleName,
            permissions: Array.isArray(actions) ? actions.join(', ') : '',
            project: projectName || '',
            projectNames: role.projectNames,
            workspaceCode: workspace.code || '',
            workspaceName: workspace.name || '',
            actualPermission: transformedPermissions,
          });
        }
      });

      const totalCount = output.length;
      output = output.slice((page - 1) * limit, page * limit);

      return {
        items: output,
        pages: {
          currentPage: page,
          totalPages: Math.ceil(totalCount / limit),
          count: totalCount,
          limit: limit,
          offset: (page - 1) * limit,
        },
      };
    } catch (error) {
      console.log(error);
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

  async getProjectNames(roleId: any) {
    const role = await this.rolesModel
      .findById(roleId)
      .populate('projects')
      .exec();

    const projectNames = role.projects.map((project: any) => project.name);
    return projectNames;
  }
}
