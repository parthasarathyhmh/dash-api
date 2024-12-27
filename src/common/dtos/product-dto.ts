import { ApiProperty, getSchemaPath } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  ValidateNested,
} from 'class-validator';
import { StockStatus } from '../schemas/product.schema';

export enum CrossSellType {
  Featured = 'featured',
  Recommended = 'recommended',
  TopSelling = 'topselling',
  New = 'new',
  Promotions = 'promotions',
}

export class Image {
  @ApiProperty({ example: 'Multipack Magnum' })
  label: string;

  @ApiProperty({
    example:
      'http://example.stg.com/media/catalog/product/2/0/20062887.jpg?quality=80&fit=bounds&height=&width=',
  })
  url: string;
}

class Category {
  @ApiProperty()
  id: number;

  @ApiProperty({ example: 'Magnum' })
  name: string;
}

export class Price {
  @ApiProperty({ example: 100.0 })
  value: number;

  @ApiProperty({ example: 'USD' })
  currency?: string;
}

export class ProductPrices {
  @ApiProperty({ type: Price })
  regular_price: Price;

  @ApiProperty({ type: Price })
  final_price: Price;

  @ApiProperty({ type: Price })
  discount?: Price;

  @ApiProperty()
  discount_percent?: number;

  @ApiProperty()
  tax?: Price;
}

export class Item {
  @ApiProperty({ example: '1077665544' })
  sku: string;

  @ApiProperty({ example: 'Multipack Magnum Mini Classic 60ml' })
  name: string;

  @ApiProperty({ enum: StockStatus })
  stock_status: StockStatus;

  @ApiProperty({ example: 'Box of 10' })
  packaging: string;

  @ApiProperty({ example: 'Holland always brings with it original' })
  description: string;

  @ApiProperty({ example: 'Holland always brings with it original' })
  short_description: string;

  @ApiProperty({ example: 'Holland always brings with it original ' })
  composition: string;

  @ApiProperty({ example: 'Storage and distribution This product should' })
  indications: string;

  @ApiProperty({ example: 'Storage and distribution This product should' })
  allergens: string;

  @ApiProperty({ example: 100 })
  quantity: number;

  @ApiProperty({ type: [Category] })
  category: Category[];

  @ApiProperty()
  recommended: boolean;

  @ApiProperty()
  featured: boolean;

  @ApiProperty()
  topselling: boolean;

  @ApiProperty()
  new: boolean;

  @ApiProperty({ type: [ProductPrices] })
  prices: ProductPrices;

  @ApiProperty({ type: [Image] })
  images: Image[];

  @ApiProperty({ type: [Image] })
  thumbnail: Image[];
}

export enum FacetType {
  Filter = 'filter',
  Range = 'range',
}

export enum SortOrder {
  NameASC = 'name:asc',
  NameDESC = 'name:desc',
  Relevance = 'relevance',
}

export class RangeOption {
  @ApiProperty({ example: 10 })
  min: number;

  @ApiProperty({ example: 50 })
  max: number;
}

export class FilterOption {
  @ApiProperty({ example: 'Ice Cream' })
  name: string;

  @ApiProperty({ example: 10 })
  count: number;
}

type FacetOption = RangeOption | FilterOption[];

export class Facet {
  @ApiProperty({ example: 'Category' })
  name: string;

  @ApiProperty({ example: FacetType.Filter })
  type: FacetType;

  @ApiProperty({
    oneOf: [
      { type: 'array', items: { $ref: getSchemaPath(FilterOption) } },
      { $ref: getSchemaPath(RangeOption) },
    ],
  })
  options: FacetOption;
}

export class ProductDetails {
  @ApiProperty()
  item: Item;
}

export class Range {
  @ApiProperty({ example: 0 })
  @IsNumber()
  min: number;

  @ApiProperty({ example: 10 })
  @IsNumber()
  max: number;
}

export class ProductFilters {
  @ApiProperty({ example: ['Magnum'], required: false })
  @IsOptional()
  @IsArray()
  categories?: string[];

  @ApiProperty({ example: ['Magnum'], required: false })
  @IsOptional()
  @IsArray()
  brands?: string[];

  @ApiProperty({ type: Range, required: false })
  @IsOptional()
  @ValidateNested()
  @Type(() => Range)
  price_range?: Range;
}

export class ProductListInput {
  @ApiProperty({ example: 1, required: false, default: 1 })
  @IsOptional()
  @IsPositive()
  page?: number;

  @ApiProperty({ example: 15, required: false, default: 15 })
  @IsOptional()
  @IsPositive()
  limit?: number;

  @ApiProperty({ type: ProductFilters })
  @IsOptional()
  @ValidateNested()
  @Type(() => ProductFilters)
  filters?: ProductFilters;

  @ApiProperty()
  @IsOptional()
  @IsEnum(SortOrder)
  sortby?: SortOrder;
}

export class ProductSearchInput extends ProductListInput {
  @ApiProperty({ example: 'searchTerm' })
  @IsString()
  query: string;
}

export class Pagination {
  @ApiProperty({ example: 5 })
  total_pages: number;

  @ApiProperty({ example: 50 })
  total_count: number;

  @ApiProperty({ example: 1 })
  current_page: number;
}

export class ProductList {
  @ApiProperty({ type: Pagination })
  pagination: Pagination;

  @ApiProperty({ type: [Facet] })
  facets: Facet[];

  @ApiProperty({ type: [Item] })
  results?: Item[];
}

export type CrossSellList = Partial<Record<CrossSellType, Item[]>>;
