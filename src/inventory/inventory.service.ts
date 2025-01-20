import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { plainToInstance } from 'class-transformer';
import { Model } from 'mongoose';
import { FilterDto } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { NormalInventory } from 'src/common/schemas/inventory.schema';
import { Product } from 'src/common/schemas/product.schema';
import { ProductDto } from 'src/products/dto/product.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(NormalInventory.name)
    private readonly inventoryModel: Model<NormalInventory>,
    @InjectModel(Product.name)
    private readonly productModel: Model<Product>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(page = 1, limit = 15, filter: FilterDto) {
    const inventoryResult = await this.paginationService.paginate(
      this.inventoryModel,
      page,
      limit,
      filter,
    );

    // Extract SKUs from the inventory data
    const skus = inventoryResult.items.map((item: any) => item.sku);

    // Fetch related product data
    const productData = await this.productModel
      .find({ sku: { $in: skus } })
      .lean()
      .exec();

    // Create a mapping of SKU to product details
    const productMap = productData.reduce((acc, product) => {
      acc[product.sku] = plainToInstance(ProductDto, product, {
        excludeExtraneousValues: true,
      });
      return acc;
    }, {} as Record<string, any>);

    // Enrich inventory data with product details
    const enrichedItems = inventoryResult.items.map((inventory: any) => ({
      ...inventory._doc,
      product: productMap[inventory.sku] || null,
    }));

    return {
      items: enrichedItems,
      pages: inventoryResult.pages,
    };
  }
}
