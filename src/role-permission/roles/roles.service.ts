import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import { AuthService } from 'src/auth/auth.service';
import { Admin, AdminDocument } from 'src/auth/schemas/admin.schema';
import { CONFIG } from 'src/utils/constants';
import { Modules, ModulesDocument } from '../modules/schemas/modules.schema';
import { RolesCreateDto } from './dto/create-role.dto';
import { roleRepository } from './roles.respository';
import { Role, RolesDocument } from './schemas/roles.schema';

@Injectable()
export class RolesService {
  constructor(
    @InjectModel(Admin.name)
    private readonly adminModel: Model<AdminDocument>,
    private readonly authService: AuthService,
    private readonly genericrepository: roleRepository,
    @InjectModel(Modules.name)
    private modulesModel: Model<ModulesDocument>,
    @InjectModel(Role.name)
    private rolesModel: Model<RolesDocument>,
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

  async findAll(
    page: number,
    perPage: number,
    skip: number,
    sortField: string,
    sortOrder: 'ascend' | 'descend',
    roleName: string,
  ): Promise<any> {
    try {
      const options = {
        skip: skip,
        limit: perPage,
        lean: true,
      };
      let query: FilterQuery<Permission> = {};
      if (roleName) {
        query = {
          roleName: new RegExp(roleName, 'i'), // Adjust field name based on your schema
        };
      }
      const getAllRecords = await this.genericrepository.findAllPaginated(
        query,
        options,
        undefined,
        sortField,
        sortOrder,
      );
      return getAllRecords;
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

  // async update(id: string, request: UpdateRoleDto): Promise<any> {
  //   try {
  //     const moduleNames = {
  //       PRODUCTS: '600',
  //       COUPONS: '601',
  //       PROMOTIONS: '602',
  //     };
  //     let loadedArray = [];
  //     for (const permission of request.permissions) {
  //       for (const action of permission.actions) {
  //         loadedArray.push(`${action}_${moduleNames[permission.moduleName]}`);
  //       }
  //     }
  //     const updatePayload = {
  //       roleName: request.roleName,
  //       permissions: loadedArray,
  //     };
  //     const update = await this.genericrepository.update(id, updatePayload);
  //     if (!update) {
  //       throw new HttpException(
  //         {
  //           message: 'Record not found.',
  //           status: 'fail',
  //         },
  //         HttpStatus.BAD_REQUEST,
  //       );
  //     }
  //     return {
  //       successed: true,
  //       message: 'Roles update successfully!',
  //     };
  //   } catch (error) {
  //     // Custom error handling logic
  //     if (error instanceof HttpException) {
  //       // Handle HttpException here or re-throw it
  //       throw error;
  //     } else {
  //       // You can throw your custom error here if needed
  //       throw new HttpException(
  //         {
  //           message: 'Internal server error!!!',
  //           stack: error.stack,
  //           name: error.name,
  //           status: 'fail',
  //           err: error.message,
  //         },
  //         HttpStatus.INTERNAL_SERVER_ERROR,
  //       );
  //     }
  //   }
  // }
  // async delete(id: string): Promise<any> {
  //   try {
  //     const canDeleteRole = await this.authService.findAdminByRoleId(id);
  //     // const canDeleteRole = await this.adminModel
  //     //   .find({
  //     //     role: id,
  //     //   })
  //     //   .exec();
  //     if (!canDeleteRole) {
  //       throw new HttpException(
  //         {
  //           message: 'Role is associated with Admin/s.',
  //           status: 'fail',
  //         },
  //         HttpStatus.BAD_REQUEST,
  //       );
  //     }
  //     const mydata = await this.genericrepository.delete(
  //       new mongoose.Types.ObjectId(id),
  //     );
  //     if (mydata) {
  //       return {
  //         successed: true,
  //         message: 'Role delete successfully!',
  //       };
  //     } else {
  //       throw new HttpException(
  //         {
  //           message: 'Record not found',
  //           status: 'fail',
  //         },
  //         HttpStatus.BAD_REQUEST,
  //       );
  //     }
  //   } catch (error) {
  //     // Custom error handling logic
  //     if (error instanceof HttpException) {
  //       // Handle HttpException here or re-throw it
  //       throw error;
  //     } else {
  //       // You can throw your custom error here if needed
  //       throw new HttpException(
  //         {
  //           message: 'Internal server error!!!',
  //           stack: error.stack,
  //           name: error.name,
  //           status: 'fail',
  //           err: error.message,
  //         },
  //         HttpStatus.INTERNAL_SERVER_ERROR,
  //       );
  //     }
  //   }
  // }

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
