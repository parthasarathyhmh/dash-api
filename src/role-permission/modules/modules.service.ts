import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CONFIG } from 'src/common/config/constants';
import { Modules, ModulesDocument } from './schemas/modules.schema';

@Injectable()
export class ModulesService {
  constructor(
    @InjectModel(Modules.name)
    private readonly modulesModel: Model<ModulesDocument>,
  ) {}

  getModulesAndActions() {
    // Convert CONFIG.MODULES to an array of { moduleId, moduleName }
    const modulesArray = Object.entries(CONFIG.MODULES).map(
      ([moduleName, moduleId]) => ({
        moduleId: moduleId,
        moduleName: moduleName,
      }),
    );

    const actionsArray = Object.entries(CONFIG.ACTIONS).map(
      ([actionName, actionId]) => ({
        actionId: actionId,
        actionName: actionName,
      }),
    );

    return {
      modules: modulesArray,
      actions: actionsArray,
    };
  }
}
