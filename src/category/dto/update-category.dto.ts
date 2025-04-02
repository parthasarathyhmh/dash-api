import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Category } from 'src/common/schemas/category.schema';

export class UpdateCategoryDto {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  id: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  name: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  url_key: string;

  @ApiProperty()
  @IsNumber()
  @IsOptional()
  is_active: number;

  @ApiProperty()
  @IsOptional()
  include_in_menu: boolean;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  position: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  level: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  product_count: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  children_count: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  is_anchor: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  path: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  category_products: string;
}

export class UpdateCategoryResponse {
  @ApiProperty()
  message: string;

  @ApiProperty()
  category: Category;
}
