import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { NormalInventory } from 'src/common/schemas/inventory.schema';
import { NormalInventoryService } from '../services/normal-inventory.service';

@ApiTags('Inventory')
@Controller('inventory/normal')
export class NormalInventoryController {
  constructor(private readonly inventoryService: NormalInventoryService) {}

  @Get()
  @ApiOperation({ summary: 'Normal Inventory List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<NormalInventory>> {
    const { page, limit } = query;
    return this.inventoryService.findAll(page, limit, filter);
  }
}
