import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Salesrule } from 'src/common/schemas/sales-rule.schema';
import { SalesruleService } from '../services/sales-rule.service';

@ApiTags('Sales Rule')
@Controller('rules/sales')
export class SalesruleController {
  constructor(private readonly salesruleService: SalesruleService) {}

  @Get()
  @ApiOperation({ summary: 'Sales Rule List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Salesrule>> {
    const { page, limit } = query;
    return this.salesruleService.findAll(page, limit, filter);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Salesrule> {
    return this.salesruleService.findOne(id);
  }
}
