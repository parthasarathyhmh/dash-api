// product.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class ProductDto {
  @ApiProperty({ required: false })
  @Expose()
  _id?: string;

  @ApiProperty({ required: false })
  @Expose()
  sku?: string;

  @ApiProperty({ required: false })
  @Expose()
  austriaDtSku?: string;

  @ApiProperty({ required: false })
  @Expose()
  name?: string;

  @ApiProperty({ required: false })
  @Expose()
  status?: number;

  @ApiProperty({ required: false })
  @Expose()
  brandName?: string;

  @ApiProperty({ required: false })
  @Expose()
  brandImage?: string;

  @ApiProperty({ required: false })
  @Expose()
  categoryName?: string;

  @ApiProperty({ required: false })
  @Expose()
  categoryId?: number;

  @ApiProperty({ required: false })
  @Expose()
  distributorCode?: number;

  @ApiProperty({ required: false })
  @Expose()
  thumbnail?: string;

  @ApiProperty({ required: false })
  @Expose()
  uom?: string;

  @ApiProperty({ required: false })
  @Expose()
  price?: number;

  @ApiProperty({ required: false })
  @Expose()
  isReturnable?: number;
}
