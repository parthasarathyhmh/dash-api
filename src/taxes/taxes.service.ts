import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Product } from 'src/common/schemas/product.schema';
import { Tax } from 'src/common/schemas/tax.schema';
import { UpdateTaxDto, UpdateTaxResponseDto } from './dto/update-tax.dto';

@Injectable()
export class TaxesService {
  constructor(
    @InjectModel(Tax.name)
    private readonly taxModel: Model<Tax>,
    private readonly paginationService: PaginationService,
    @InjectModel(Product.name) private readonly productModel: Model<Product>,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Tax>> {
    return this.paginationService.paginate(
      this.taxModel,
      page,
      limit,
      filter,
      undefined,
      undefined,
      'Tax',
    );
  }

  //update api
  async update(
    id: string,
    updateDto: UpdateTaxDto,
  ): Promise<UpdateTaxResponseDto> {
    const product = await this.productModel
      .findOne({ sku: updateDto.sku })
      .exec();

    if (!product)
      throw new NotFoundException(
        `Product with sku '${updateDto.sku}' not found`,
      );

    const tax = await this.taxModel
      .findByIdAndUpdate(id, { ...updateDto }, { new: true })
      .exec();

    if (!tax) {
      throw new NotFoundException(`Tax not found`);
    }

    return { message: `Tax updated successfully`, tax };
  }
}
