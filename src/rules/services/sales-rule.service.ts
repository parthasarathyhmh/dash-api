import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Salesrule } from 'src/common/schemas/sales-rule.schema';
import {
  UpdateSalesRuleDto,
  UpdateSalesRuleResponse,
} from '../dto/sales-rule.dto';

@Injectable()
export class SalesruleService {
  constructor(
    @InjectModel(Salesrule.name)
    private readonly salesruleModel: Model<Salesrule>,
    private readonly paginationService: PaginationService,
    private readonly azureStorageService: AzureStorageService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Salesrule>> {
    return this.paginationService.paginate(
      this.salesruleModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string): Promise<Salesrule> {
    const rule = await this.salesruleModel.findOne({ id });
    if (!rule) {
      throw new NotFoundException('Rule not found');
    }

    return rule;
  }

  async update(
    body: { fields: Record<string, any>; files: Record<string, any> },
    id: string,
  ): Promise<UpdateSalesRuleResponse> {
    const { fields, files } = body;

    const updatedData: Partial<UpdateSalesRuleDto> = {
      ...fields,
    };

    // Image fields
    const fileKeys = ['promo_image', 'promo_image_large'];

    // Process each file
    for (const key of fileKeys) {
      if (files[key]) {
        updatedData[key] = await this.azureStorageService.uploadFile(
          files[key].buffer,
          files[key].filename,
          files[key].mimetype,
          'sales-rules',
        );
      }
    }

    // Remove undefined values
    Object.keys(updatedData).forEach(
      (key) =>
        updatedData[key as keyof UpdateSalesRuleDto] === undefined &&
        delete updatedData[key as keyof UpdateSalesRuleDto],
    );

    const rule = await this.salesruleModel.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!rule) throw new NotFoundException(`rule not found.`);

    return { message: `rule updated successfully.`, rule };
  }
}
