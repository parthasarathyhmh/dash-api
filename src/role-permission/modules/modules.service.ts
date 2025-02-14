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
    const actionsArray = Object.entries(CONFIG.ACTIONS).map(
      ([actionName, actionId]) => ({
        actionId: actionId,
        actionName: actionName,
      }),
    );
    const modulesArray = Object.values(CONFIG.MODULES);
    return {
      modules: modulesArray,
      actions: actionsArray,
    };
  }
}
