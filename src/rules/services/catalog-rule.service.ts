import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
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
    id: string,
    updateDto: UpdateCatalogruleDto,
  ): Promise<UpdateCatalogResponse> {
    const rule = await this.catalogruleModel.findByIdAndUpdate(
      id,
      { ...updateDto },
      { new: true },
    );
    if (!rule) {
      throw new NotFoundException('Rule not found');
    }

    return { message: `Rules updated successfully`, rule };
  }
}
