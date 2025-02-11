import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CONFIG } from 'src/config/constants';
import { Modules, ModulesDocument } from './schemas/modules.schema';

@Injectable()
export class ModulesService {
  constructor(
    @InjectModel(Modules.name)
    private readonly modulesModel: Model<ModulesDocument>,
  ) {}

  getModulesAndActions() {
    return {
      modules: CONFIG.MODULES,
      actions: CONFIG.ACTIONS,
    };
  }
}
