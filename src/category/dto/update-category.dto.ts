import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Category } from 'src/common/schemas/category.schema';
import { CategoryDto } from './category.dto';

export class UpdateCategoryDto extends PartialType(CategoryDto) {}

export class UpdateCategoryResponse {
  @ApiProperty()
  message: string;

  @ApiProperty()
  category: Category;
}
