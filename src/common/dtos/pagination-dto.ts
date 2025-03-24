import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class PageDto {
  @ApiProperty({
    required: false,
    description: 'Page number for pagination',
    example: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  page?: number;

  @ApiProperty({
    required: false,
    description: 'Limit per page for pagination',
    example: 15,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  limit?: number;
}

export class PageProjectDto extends PageDto {
  @ApiProperty()
  @IsMongoId()
  @IsNotEmpty()
  projectId: string;
}
export class FilterDto {
  @ApiProperty({
    required: false,
    description: 'Search filters applied to specific fields',
    type: Object,
    example: { name: 'jhon', email: 'j@gmai' },
  })
  @IsOptional()
  @IsObject()
  search?: Record<string, string>; // Accepts key-value pairs for searching

  @ApiProperty({
    required: false,
    description: 'Filters applied to specific fields',
    type: Object,
    example: { isActive: 'true', dtCode: 'DT0002' },
  })
  @IsOptional()
  @IsObject()
  filters?: Record<string, string>;

  @ApiProperty({
    required: false,
    description: 'Field to sort by',
    example: 'createdAt',
  })
  @IsOptional()
  @IsString()
  sortField?: string;

  @ApiProperty({
    required: false,
    description: 'Sort order (ASC or DESC)',
    example: 'ASC',
  })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder;

  @ApiProperty()
  @IsMongoId()
  @IsOptional()
  projectId?: string;
}

export class Page {
  @ApiProperty()
  currentPage: number;

  @ApiProperty()
  totalPages: number;

  @ApiProperty()
  count: number;

  @ApiProperty()
  limit: number;

  @ApiProperty()
  offset: number;
}

export class Paginated<T> {
  @ApiProperty({ type: Object, isArray: true })
  items: T[];

  @ApiProperty()
  pages: Page;
}
