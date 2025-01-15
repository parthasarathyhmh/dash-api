import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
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
}
