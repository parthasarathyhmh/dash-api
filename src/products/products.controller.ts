import {
  Controller,
  Get,
  Param,
  Patch,
  Query,
  Req,
  UseInterceptors,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FastifyRequest } from 'fastify';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { MultipartInterceptor } from 'src/common/interceptor/multipart.interceptor';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Product } from 'src/common/schemas/product.schema';
import { ProductsService } from './products.service';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Products List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Product>> {
    const { page, limit } = query;
    return this.productsService.findAll(page, limit, filter);
  }

  @Get(':id')
  @ApiOperation({ summary: 'View Product' })
  findOne(@Param('id') id: string): Promise<Product> {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Edit Product rules' })
  @UseInterceptors(MultipartInterceptor)
  async update(@Param('id') id: string, @Req() request: FastifyRequest) {
    const body = request.body as {
      fields: Record<string, any>;
      files: Record<string, any>;
    };
    return this.productsService.update(body, id);
  }
}
