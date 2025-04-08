import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateSystemconfigDto } from './dto/create-systemconfig.dto';
import {
  Systemconfig,
  SystemconfigDocument,
} from './schema/systemconfig.schema';

@Injectable()
export class SystemconfigService {
  constructor(
    @InjectModel(Systemconfig.name)
    private systemConfigModel: Model<SystemconfigDocument>,
  ) {}

  async saveConfigValue(
    fieldValues: CreateSystemconfigDto[],
  ): Promise<Systemconfig[]> {
    const operations = fieldValues.map(async (fieldValue) => {
      return this.systemConfigModel.findOneAndUpdate(
        { field: fieldValue.field },
        { value: fieldValue.value },
        { upsert: true, new: true },
      );
    });

    return await Promise.all(operations);
  }

  async getConfigValue(fieldName: string): Promise<string> {
    const config = await this.systemConfigModel
      .findOne({ field: fieldName })
      .lean();
    return config ? config.value : '';
  }

  async getConfigValues(fieldNames: string[]): Promise<Systemconfig[]> {
    return await this.systemConfigModel
      .find({ field: { $in: fieldNames } })
      .lean();
  }
}
