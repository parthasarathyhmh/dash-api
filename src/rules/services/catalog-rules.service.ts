import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Catalogrule } from 'src/common/schemas/catalog-rules.schema';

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
    const product = await this.catalogruleModel.findOne({ id });
    if (!product) {
      throw new NotFoundException('Rule not found');
    }

    return product;
  }
}
