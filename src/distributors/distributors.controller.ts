import { FilterDto, PageDto, Paginated } from '@/common/dtos/pagination-dto';
import { FilterPipe } from '@/common/paginator/paginator.transform.pipe';
import { Distributor } from '@/common/schemas/distributor.schema';
import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { DistributorsService } from './distributors.service';

@ApiTags('Distributors')
@Controller('distributors')
export class DistributorsController {
  constructor(private readonly distributorsService: DistributorsService) {}

  @Get()
  @ApiOperation({ summary: 'Distributors List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Distributor>> {
    const { page, limit } = query;
    return this.distributorsService.findAll(page, limit, filter);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Distributor> {
    return this.distributorsService.findOne(id);
  }
}
