import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TerritoryService } from './territory.service';

@ApiTags('Territory')
@Controller('territory')
export class TerritoryController {
  constructor(private readonly territoryService: TerritoryService) {}

  @Get()
  findAll() {
    return this.territoryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.territoryService.findOne(+id);
  }
}
