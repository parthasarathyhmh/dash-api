import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { AuthService } from 'src/auth/auth.service';
import { Admin, AdminDocument } from 'src/auth/schemas/admin.schema';
import { FilterDto } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CONFIG } from 'src/utils/constants';
import { Modules, ModulesDocument } from '../modules/schemas/modules.schema';
import { RolesCreateDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleRepository } from './roles.respository';
import { Role, RolesDocument } from './schemas/roles.schema';

@Injectable()
export class RolesService {
  constructor(
    @InjectModel(Admin.name)
    private readonly adminModel: Model<AdminDocument>,
    private readonly authService: AuthService,
    private readonly genericrepository: RoleRepository,
    @InjectModel(Modules.name)
    private readonly modulesModel: Model<ModulesDocument>,
    @InjectModel(Role.name)
    private readonly rolesModel: Model<RolesDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(request: RolesCreateDto): Promise<any> {
    try {
      const existingRole = await this.rolesModel
        .findOne({ roleName: request.roleName })
        .exec();

      if (existingRole) {
        throw new BadRequestException({
          message: `Role name "${request.roleName}" already exists.`,
        });
      }
      // Fetch all modules from the database
      const modulesFromDb = await this.modulesModel.find();
      const moduleMap = new Map<string, number>();

      // Map module names to their IDs for quick lookup
      for (const module of modulesFromDb) {
        moduleMap.set(module.moduleName, module.id);
      }
      const actionNames = {
        CREATE: CONFIG.ACTIONS.CREATE,
        READ: CONFIG.ACTIONS.READ,
        UPDATE: CONFIG.ACTIONS.UPDATE,
        DELETE: CONFIG.ACTIONS.DELETE,
        MANAGE: CONFIG.ACTIONS.MANAGE,
      };

      const loadedArray = [];
      for (const permission of request.permissions) {
        if (!moduleMap.has(permission.moduleName)) {
          throw new Error(`Module ${permission.moduleName} does not exist`);
        }

        for (const action of permission.actions) {
          loadedArray.push(
            `${actionNames[action]}_${moduleMap.get(permission.moduleName)}`,
          );
        }
      }
      const createPayload = {
        roleName: request.roleName,
        permissions: loadedArray,
      };
      await this.genericrepository.create(createPayload as any);
      return {
        successed: true,
        message: 'Roles created successfully!',
      };
    } catch (error) {
      throw new HttpException(
        {
          message: error.message || 'Internal server error',
          status: 'fail',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async findAll(page = 1, limit = 15, filter: FilterDto) {
    return this.paginationService.paginate(
      this.rolesModel,
      page,
      limit,
      filter,
      ['roleName'], // Specify fields to apply search logic
    );
  }

  async update(id: string, request: UpdateRoleDto): Promise<any> {
    try {
      // Fetch all modules from the database
      const modulesFromDb = await this.modulesModel.find();
      const moduleMap = new Map<string, number>();

      // Map module names to their IDs for quick lookup
      for (const module of modulesFromDb) {
        moduleMap.set(module.moduleName, module.id);
      }
      const actionNames = {
        CREATE: CONFIG.ACTIONS.CREATE,
        READ: CONFIG.ACTIONS.READ,
        UPDATE: CONFIG.ACTIONS.UPDATE,
        DELETE: CONFIG.ACTIONS.DELETE,
        MANAGE: CONFIG.ACTIONS.MANAGE,
      };

      const loadedArray = [];
      for (const permission of request.permissions) {
        if (!moduleMap.has(permission.moduleName)) {
          throw new Error(`Module ${permission.moduleName} does not exist`);
        }

        for (const action of permission.actions) {
          loadedArray.push(
            `${actionNames[action]}_${moduleMap.get(permission.moduleName)}`,
          );
        }
      }
      const updatePayload = {
        roleName: request.roleName,
        permissions: loadedArray,
      };
      const update = await this.genericrepository.update(id, updatePayload);
      if (!update) {
        throw new HttpException(
          {
            message: 'Record not found.',
            status: 'fail',
          },
          HttpStatus.BAD_REQUEST,
        );
      }
      return {
        successed: true,
        message: 'Roles update successfully!',
      };
    } catch (error) {
      // Custom error handling logic
      if (error instanceof HttpException) {
        // Handle HttpException here or re-throw it
        throw error;
      } else {
        // You can throw your custom error here if needed
        throw new HttpException(
          {
            message: 'Internal server error!!!',
            stack: error.stack,
            name: error.name,
            status: 'fail',
            err: error.message,
          },
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
  }

  async delete(id: string): Promise<any> {
    try {
      const canDeleteRole = await this.authService.findAdminByRoleId(id);

      if (!canDeleteRole) {
        throw new HttpException(
          {
            message: 'Role is associated with Admin/s.',
            status: 'fail',
          },
          HttpStatus.BAD_REQUEST,
        );
      }
      const mydata = await this.genericrepository.delete(
        new mongoose.Types.ObjectId(id),
      );
      if (mydata) {
        return {
          successed: true,
          message: 'Role delete successfully!',
        };
      } else {
        throw new HttpException(
          {
            message: 'Record not found',
            status: 'fail',
          },
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      } else {
        throw new BadRequestException({
          message: error.message || 'Failed to delete the role.',
        });
      }
    }
  }

  // async findRoleByPermissionName(permissionName: string) {
  //   const rolesUsingPermission =
  //     await this.genericrepository.findRoleByPermissionId(permissionName);
  //   return rolesUsingPermission[0] ? false : true;
  // }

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
}
