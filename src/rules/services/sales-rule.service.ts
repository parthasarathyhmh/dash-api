import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Salesrule } from 'src/common/schemas/sales-rule.schema';

@Injectable()
export class SalesruleService {
  constructor(
    @InjectModel(Salesrule.name)
    private readonly salesruleModel: Model<Salesrule>,
    private readonly paginationService: PaginationService,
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
    const product = await this.salesruleModel.findOne({ id });
    if (!product) {
      throw new NotFoundException('Rule not found');
    }

    return product;
  }
}
