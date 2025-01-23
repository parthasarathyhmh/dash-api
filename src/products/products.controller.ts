import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Product } from 'src/common/schemas/product.schema';
import { ProductsService } from './products.service';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Customer List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Product>> {
    const { page, limit } = query;
    return this.productsService.findAll(page, limit, filter);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Product> {
    return this.productsService.findOne(id);
  }
}
