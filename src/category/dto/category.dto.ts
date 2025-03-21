import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CategoryDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  parent_id: number;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  url_key: string;

  @ApiProperty()
  @Expose()
  is_active: number;

  @ApiProperty()
  @Expose()
  include_in_menu: boolean;

  @ApiProperty()
  @Expose()
  position: number;

  @ApiProperty()
  @Expose()
  level: number;

  @ApiProperty()
  @Expose()
  product_count: number;

  @ApiProperty()
  @Expose()
  children_count: number;

  @ApiProperty()
  @Expose()
  is_anchor: number;

  @ApiProperty()
  @Expose()
  path: string;

  @ApiProperty()
  @Expose()
  category_products: string;

  @ApiProperty()
  @Expose()
  children?: CategoryDto[];
}
