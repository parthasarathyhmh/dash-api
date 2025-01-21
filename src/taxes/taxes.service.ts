import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Tax } from 'src/common/schemas/tax.schema';

@Injectable()
export class TaxesService {
  constructor(
    @InjectModel(Tax.name)
    private readonly priceModel: Model<Tax>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Tax>> {
    return this.paginationService.paginate(
      this.priceModel,
      page,
      limit,
      filter,
      undefined,
      undefined,
      'Tax',
    );
  }
}
