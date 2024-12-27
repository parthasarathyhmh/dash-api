import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { GenericRepository } from 'src/repository/GenericMongoRepository';
import { Role, RolesDocument } from './schemas/roles.schema';

@Injectable()
export class roleRepository extends GenericRepository<RolesDocument> {
  constructor(
    @InjectModel(Role.name)
    protected readonly model: Model<RolesDocument>,
  ) {
    super(model);
  }
}
