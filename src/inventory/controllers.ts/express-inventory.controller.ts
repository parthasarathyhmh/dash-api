import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { ExpressInventory } from 'src/common/schemas/inventory.schema';
import { ExpressInventoryService } from '../services/express-inventory.service';

@ApiTags('Inventory')
@Controller('inventory/express')
export class ExpressInventoryController {
  constructor(private readonly inventoryService: ExpressInventoryService) {}

  @Get()
  @ApiOperation({ summary: 'Express Inventory List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<ExpressInventory>> {
    const { page, limit } = query;
    return this.inventoryService.findAll(page, limit, filter);
  }
}
