import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Price } from 'src/common/schemas/prices.schema';
import { PricesService } from './prices.service';

@ApiTags('Prices')
@Controller('prices')
export class PricesController {
  constructor(private readonly pricesService: PricesService) {}

  @Get()
  @ApiOperation({ summary: 'catalog Rules List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Price>> {
    const { page, limit } = query;
    return this.pricesService.findAll(page, limit, filter);
  }
}
