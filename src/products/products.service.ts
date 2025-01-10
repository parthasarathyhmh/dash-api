import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { plainToInstance } from 'class-transformer';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Product } from 'src/common/schemas/product.schema';
import { ProductDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<Product>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<ProductDto>> {
    const paginatedResult = await this.paginationService.paginate(
      this.productModel,
      page,
      limit,
      filter,
      ['name'], // Specify fields to apply search logic
    );

    // Automatically transform items to match ProductDto structure
    const transformedItems = plainToInstance(
      ProductDto,
      paginatedResult.items,
      {
        excludeExtraneousValues: true, // Ensures only @Expose fields are included
      },
    );

    return {
      items: transformedItems,
      pages: paginatedResult.pages,
    };
  }

  async findOne(id: string): Promise<ProductDto> {
    const product = await this.productModel.findById(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    const transformedItems = plainToInstance(ProductDto, product, {
      excludeExtraneousValues: true, // Ensures only @Expose fields are included
    });
    return transformedItems;
  }
}
