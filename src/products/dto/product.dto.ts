// product.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { CategoryDto } from 'src/category/dto/category.dto';

export class ProductDto {
  @ApiProperty()
  @Expose()
  _id: string;

  @ApiProperty()
  @Expose()
  sku: string;

  @ApiProperty()
  @Expose()
  austriaDtSku: string;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  status: number;

  @ApiProperty()
  @Expose()
  brandName: string;

  @ApiProperty()
  @Expose()
  brandImage: string;

  @ApiProperty()
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => CategoryDto)
  category: CategoryDto[];

  @ApiProperty()
  @Expose()
  distributorCode: number;

  @ApiProperty()
  @Expose()
  thumbnail: string;

  @ApiProperty()
  @Expose()
  uom: string;

  @ApiProperty()
  @Expose()
  price: number;

  @ApiProperty()
  @Expose()
  specialPrice: number;

  @ApiProperty()
  @Expose()
  isReturnable: number;

  @ApiProperty()
  @Expose()
  quantityAndStockStatus: number;

  @ApiProperty()
  @Expose()
  stock: number;
}
