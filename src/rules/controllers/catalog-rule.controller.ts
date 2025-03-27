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
import { Catalogrule } from 'src/common/schemas/catalog-rule.schema';
import { CatalogService } from '../services/catalog-rule.service';

@ApiTags('Rules')
@Controller('rules/catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get()
  @ApiOperation({ summary: 'Catalog Rules List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Catalogrule>> {
    const { page, limit } = query;
    return this.catalogService.findAll(page, limit, filter);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Catalog details' })
  async findOne(@Param('id') id: string): Promise<Catalogrule> {
    return this.catalogService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Edit Catalog rules' })
  @UseInterceptors(MultipartInterceptor)
  async update(@Param('id') id: string, @Req() request: FastifyRequest) {
    const body = request.body as {
      fields: Record<string, any>;
      files: Record<string, any>;
    };
    return this.catalogService.update(body, id);
  }
}
