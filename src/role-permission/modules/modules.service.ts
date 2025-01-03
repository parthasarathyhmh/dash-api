import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { FilterQuery, Model } from 'mongoose';
import { RolesService } from '../roles/roles.service';
import { CreateModulesDto } from './dto/create-modules.dto';
import { modulesRepository } from './modules.repository';
import { Modules, ModulesDocument } from './schemas/modules.schema';

@Injectable()
export class ModulesService {
  constructor(
    @InjectModel(Modules.name)
    private modulesModel: Model<ModulesDocument>,
    private readonly genericrepository: modulesRepository,
    private readonly roleService: RolesService,
  ) {}
  async create(request: CreateModulesDto): Promise<any> {
    try {
      const formattedModuleName = request.moduleName.toUpperCase();

      // Get the last module by descending order of `id`
      const lastModule = await this.modulesModel
        .findOne()
        .sort({ id: -1 })
        .exec();

      // Calculate the new `id`
      const newId = lastModule ? lastModule.id + 1 : 1;

      const newModule = new this.modulesModel({
        id: newId,
        moduleName: formattedModuleName,
      });

      await newModule.save();

      return {
        successed: true,
        message: 'Module created successfully!',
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

  async findAll(
    page: number,
    perPage: number,
    skip: number,
    sortField: string,
    sortOrder: 'ascend' | 'descend',
    permissionName: string,
  ): Promise<any> {
    try {
      const options = {
        skip: skip,
        limit: perPage,
        lean: true,
      };
      let query: FilterQuery<Permission> = {};
      if (permissionName) {
        query = {
          ModuleName: new RegExp(permissionName, 'i'), // Adjust field name based on your schema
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
  // async update(id: string, request: UpdateModulesDto): Promise<any> {
  //   try {

  //     const update = await this.genericrepository.update(id, request);

  //     if(!update){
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
  //       message: "Module update successfully!",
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
  //           message: "Internal server error!!!",
  //           stack: error.stack,
  //           name: error.name,
  //           status: "fail",
  //           err: error.message,
  //         },
  //         HttpStatus.INTERNAL_SERVER_ERROR
  //       );
  //     }
  //   }
  // }
  async delete(id: string): Promise<any> {
    try {
      const mydata = await this.genericrepository.delete(
        new mongoose.Types.ObjectId(id),
      );
      if (mydata) {
        return {
          successed: true,
          message: 'Permission delete successfully!',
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
}
