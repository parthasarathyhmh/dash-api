import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { NormalInventory } from 'src/common/schemas/inventory.schema';
import { Product } from 'src/common/schemas/product.schema';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(NormalInventory.name)
    private readonly inventoryModel: Model<NormalInventory>,
    @InjectModel(Product.name)
    private readonly productModel: Model<Product>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<NormalInventory>> {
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
