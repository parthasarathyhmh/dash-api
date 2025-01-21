import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Price } from 'src/common/schemas/prices.schema';

@Injectable()
export class PricesService {
  constructor(
    @InjectModel(Price.name)
    private readonly priceModel: Model<Price>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Price>> {
    return this.paginationService.paginate(
      this.priceModel,
      page,
      limit,
      filter,
      undefined,
      undefined,
      'Price',
    );
  }

  async findOne(id: string): Promise<Price> {
    const price = await this.priceModel.findOne({ id });
    if (!price) {
      throw new NotFoundException('Rule not found');
    }

    return price;
  }
}
