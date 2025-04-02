import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Category } from 'src/common/schemas/category.schema';
import { CategoryService } from './category.service';
import { UpdateCategoryDto } from './dto/update-category.dto';

@ApiTags('Category')
@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  @ApiOperation({ summary: 'Category List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Category>> {
    const { page, limit } = query;
    return this.categoryService.findAll(page, limit, filter);
  }

  @Patch(':rootParentId')
  @ApiOperation({ summary: 'Edit Category' })
  async update(
    @Param('rootParentId') rootParentId: string,
    @Body() updateDto: UpdateCategoryDto,
  ) {
    return this.categoryService.update(rootParentId, updateDto);
  }
}
