import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Product } from 'src/common/schemas/product.schema';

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
  ): Promise<Paginated<Product>> {
    return this.paginationService.paginate(
      this.productModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }
}
