import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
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
  @IsString()
  name?: string;

  @ApiProperty()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IV)
  category?: IV[];

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  bestSeller?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsBoolean()
  new?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsString()
  image?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  thumbnail?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  smallImage?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  price?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  specialPrice?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  status?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  brandImage?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  shortDescription?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  quantity?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  brands?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  minSaleQty?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  maxSaleQty?: number;

  @ApiProperty()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => StockInterface)
  tags?: StockInterface[];

  @ApiProperty()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Types)
  type?: Types[];

  @ApiProperty()
  @IsOptional()
  @IsString()
  distributorCode?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  quantityAndStockStatus?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  priceAtDefaultAddress?: number;

  @ApiProperty()
  @IsOptional()
  @ValidateNested()
  @Type(() => PriceAtAddress)
  priceAtAddress?: PriceAtAddress;

  @ApiProperty()
  @IsOptional()
  @IsString()
  urlPath?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  urlKey?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  brandName?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  attributeSetId?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  typeId?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  rowId?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  optionsContainer?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  isReturnable?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  pricePerUnit?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  specialFromDate?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  specialToDate?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  organizationCode?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  eanId?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  uom?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  specialPricePerUnit?: number;
}

export class UpdateProductResponse {
  @ApiProperty()
  message: string;

  @ApiProperty()
  product: Product;
}
