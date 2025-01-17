import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Catalogrule } from 'src/common/schemas/catalog-rules.schema';
import { CatalogService } from '../services/catalog-rules.service';

@ApiTags('Catalog Rules')
@Controller('rules/catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get()
  @ApiOperation({ summary: 'catalog Rules List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Catalogrule>> {
    const { page, limit } = query;
    return this.catalogService.findAll(page, limit, filter);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Catalogrule> {
    return this.catalogService.findOne(id);
  }
}
