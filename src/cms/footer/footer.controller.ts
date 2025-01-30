import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { CreateFooterDto } from './dto/create-footer.dto';
import { UpdateFooterResponseDto } from './dto/update-footer.dto';
import { FooterService } from './footer.service';
import { Footer } from './schema/footer.schema';

@ApiTags('Footers')
@Controller('cms/footers')
export class FooterController {
  constructor(private readonly footerService: FooterService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new Footer' })
  async create(@Body() createFooterDto: CreateFooterDto): Promise<Footer> {
    return this.footerService.create(createFooterDto);
  }

  @Get()
  @ApiOperation({ summary: 'Footer List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Footer>> {
    const { page, limit } = query;
    return this.footerService.findAll(page, limit, filter);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a Footer by ID' })
  async findOne(@Param('id') id: string): Promise<Footer> {
    return this.footerService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a Footer by ID' })
  async update(
    @Param('id') id: string,
    @Body() updateFooterDto: CreateFooterDto,
  ): Promise<UpdateFooterResponseDto> {
    return this.footerService.update(id, updateFooterDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete by Footer ID' })
  async remove(@Param('id') id: string) {
    return this.footerService.remove(id);
  }
}
