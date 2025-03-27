import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Catalogrule } from 'src/common/schemas/catalog-rule.schema';
import {
  UpdateCatalogResponse,
  UpdateCatalogruleDto,
} from '../dto/catalog-rules.dto';

@Injectable()
export class CatalogService {
  constructor(
    @InjectModel(Catalogrule.name)
    private readonly catalogruleModel: Model<Catalogrule>,
    private readonly paginationService: PaginationService,
    private readonly azureStorageService: AzureStorageService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Catalogrule>> {
    return this.paginationService.paginate(
      this.catalogruleModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string): Promise<Catalogrule> {
    const rule = await this.catalogruleModel.findOne({ id });
    if (!rule) {
      throw new NotFoundException('Rule not found');
    }

    return rule;
  }

  async update(
    body: { fields: Record<string, any>; files: Record<string, any> },
    id: string,
  ): Promise<UpdateCatalogResponse> {
    const { fields, files } = body;

    const updatedData: Partial<UpdateCatalogruleDto> = {
      ...fields,
    };

    // Image fields
    const fileKeys = [
      'promoImage',
      'promoImageLarge',
      'groupImageDesktop',
      'groupImageMobile',
    ];

    // Process each file
    for (const key of fileKeys) {
      if (files[key]) {
        updatedData[key] = await this.azureStorageService.uploadFile(
          files[key].buffer,
          files[key].filename,
          files[key].mimetype,
          'catalog-rules',
        );
      }
    }

    // Remove undefined values
    Object.keys(updatedData).forEach(
      (key) =>
        updatedData[key as keyof UpdateCatalogruleDto] === undefined &&
        delete updatedData[key as keyof UpdateCatalogruleDto],
    );

    const rule = await this.catalogruleModel.findByIdAndUpdate(
      id,
      updatedData,
      { new: true },
    );

    if (!rule) throw new NotFoundException(`rule not found.`);

    return { message: `rule updated successfully.`, rule };
  }
}
