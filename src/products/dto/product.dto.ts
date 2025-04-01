import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import {
  IV,
  PriceAtAddress,
  StockInterface,
  Types,
} from 'src/common/dtos/product-dto';
import { Product } from 'src/common/schemas/product.schema';

export class UpdateProductDto {
  @ApiProperty()
  @IsOptional()
  name?: string;

  @ApiProperty()
  @IsOptional()
  category?: IV[];

  @ApiProperty()
  @IsOptional()
  isFeatured?: boolean;

  @ApiProperty()
  @IsOptional()
  bestSeller?: boolean;

  @ApiProperty()
  @IsOptional()
  new?: boolean;

  @ApiProperty()
  @IsOptional()
  image?: string;

  @ApiProperty()
  @IsOptional()
  thumbnail?: string;

  @ApiProperty()
  @IsOptional()
  smallImage?: string;

  @ApiProperty()
  @IsOptional()
  price?: number;

  @ApiProperty()
  @IsOptional()
  specialPrice?: number;

  @ApiProperty()
  @IsOptional()
  status?: number;

  @ApiProperty()
  @IsOptional()
  brandImage?: string;

  @ApiProperty()
  @IsOptional()
  shortDescription?: string;

  @ApiProperty()
  @IsOptional()
  quantity?: number;

  @ApiProperty()
  @IsOptional()
  brands?: string;

  @ApiProperty()
  @IsOptional()
  minSaleQty?: number;

  @ApiProperty()
  @IsOptional()
  maxSaleQty?: number;

  @ApiProperty()
  @IsOptional()
  tags?: StockInterface[];

  @ApiProperty()
  @IsOptional()
  type?: Types[];

  @ApiProperty()
  @IsOptional()
  distributorCode?: string;

  @ApiProperty()
  @IsOptional()
  quantityAndStockStatus?: number;

  @ApiProperty()
  @IsOptional()
  priceAtDefaultAddress?: number;

  @ApiProperty()
  @IsOptional()
  priceAtAddress?: PriceAtAddress;

  @ApiProperty()
  @IsOptional()
  urlPath?: string;

  @ApiProperty()
  @IsOptional()
  urlKey?: string;

  @ApiProperty()
  @IsOptional()
  brandName?: string;

  @ApiProperty()
  @IsOptional()
  attributeSetId?: number;

  @ApiProperty()
  @IsOptional()
  typeId?: string;

  @ApiProperty()
  @IsOptional()
  rowId?: number;

  @ApiProperty()
  @IsOptional()
  optionsContainer?: string;

  @ApiProperty()
  @IsOptional()
  isReturnable?: number;

  @ApiProperty()
  @IsOptional()
  pricePerUnit?: number;

  @ApiProperty()
  @IsOptional()
  specialFromDate?: string;

  @ApiProperty()
  @IsOptional()
  specialToDate?: string;

  @ApiProperty()
  @IsOptional()
  organizationCode?: number;

  @ApiProperty()
  @IsOptional()
  eanId?: number;

  @ApiProperty()
  @IsOptional()
  uom?: string;

  @ApiProperty()
  @IsOptional()
  specialPricePerUnit?: number;
}

export class UpdateProductResponse {
  @ApiProperty()
  message: string;

  @ApiProperty()
  product: Product;
}
