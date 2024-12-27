import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { GenericRepository } from 'src/repository/GenericMongoRepository';
import { Admin, AdminDocument } from './schemas/admin.schema';

@Injectable()
export class authRepository extends GenericRepository<AdminDocument> {
  constructor(
    @InjectModel(Admin.name)
    protected readonly model: Model<AdminDocument>,
  ) {
    super(model);
  }
}
