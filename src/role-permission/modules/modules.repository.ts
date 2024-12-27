import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { GenericRepository } from 'src/repository/GenericMongoRepository';
import { Modules, ModulesDocument } from './schemas/modules.schema';

@Injectable()
export class modulesRepository extends GenericRepository<ModulesDocument> {
  constructor(
    @InjectModel(Modules.name)
    protected readonly model: Model<ModulesDocument>,
  ) {
    super(model);
  }
}
