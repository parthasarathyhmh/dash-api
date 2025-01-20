// product.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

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
  categoryName: string;

  @ApiProperty()
  @Expose()
  categoryId: number;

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
  isReturnable: number;

  @ApiProperty()
  @Expose()
  quantityAndStockStatus: number;
}
