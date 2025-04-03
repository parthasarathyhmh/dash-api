import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Product } from 'src/common/schemas/product.schema';
import { UpdateProductDto, UpdateProductResponse } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<Product>,
    private readonly paginationService: PaginationService,
    private readonly azureStorageService: AzureStorageService,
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

  async update(
    body: { fields: Record<string, any>; files: Record<string, any> },
    id: string,
  ): Promise<UpdateProductResponse> {
    const { fields, files } = body;

    // Convert JSON string fields to objects/arrays
    const jsonFields = ['category', 'tags', 'type', 'priceAtAddress'];
    for (const key of jsonFields) {
      if (fields[key]) {
        try {
          fields[key] = JSON.parse(fields[key]); // Convert to JSON
        } catch (error) {
          console.error(`Failed to parse field ${key}:`, error);
          throw new BadRequestException(`${key} must be a valid JSON`);
        }
      }
    }

    const updatedData: Partial<UpdateProductDto> = {
      ...fields,
    };

    // Image fields
    const fileKeys = ['image', 'smallImage', 'thumbnail', 'brandImage'];

    // Process each file
    for (const key of fileKeys) {
      if (files[key]) {
        updatedData[key] = await this.azureStorageService.uploadFile(
          files[key].buffer,
          files[key].filename,
          files[key].mimetype,
          'products',
        );
      }
    }

    // Remove undefined values
    Object.keys(updatedData).forEach(
      (key) =>
        updatedData[key as keyof UpdateProductDto] === undefined &&
        delete updatedData[key as keyof UpdateProductDto],
    );

    const product = await this.productModel.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!product) throw new NotFoundException(`Product not found.`);

    return { message: `Product updated successfully.`, product };
  }
}
