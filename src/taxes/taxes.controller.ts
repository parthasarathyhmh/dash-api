import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Tax } from 'src/common/schemas/tax.schema';
import { UpdateTaxDto, UpdateTaxResponseDto } from './dto/update-tax.dto';
import { TaxesService } from './taxes.service';

@ApiTags('Taxes')
@Controller('taxes')
export class TaxesController {
  constructor(private readonly taxesService: TaxesService) {}

  @Get()
  @ApiOperation({ summary: 'Taxes List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Tax>> {
    const { page, limit } = query;
    return this.taxesService.findAll(page, limit, filter);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Edit Tax' })
  async update(
    @Param('id') id: string,
    @Body(new ValidationPipe({ whitelist: true })) updateDto: UpdateTaxDto,
  ): Promise<UpdateTaxResponseDto> {
    return this.taxesService.update(id, updateDto);
  }
}
