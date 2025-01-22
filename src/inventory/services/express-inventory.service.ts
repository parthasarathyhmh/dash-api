import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { ExpressInventory } from 'src/common/schemas/inventory.schema';

@Injectable()
export class ExpressInventoryService {
  constructor(
    @InjectModel(ExpressInventory.name)
    private readonly inventoryModel: Model<ExpressInventory>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<ExpressInventory>> {
    return this.paginationService.paginate(
      this.inventoryModel,
      page,
      limit,
      filter,
      undefined,
      undefined,
      'Inventory',
    );
  }
}
