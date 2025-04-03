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
import { CONFIG } from 'src/common/config/constants';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import {
  FilterDto,
  PageProjectDto,
  Paginated,
} from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { CreateFooterDto } from './dto/create-footer.dto';
import {
  UpdateFooterDto,
  UpdateFooterResponseDto,
} from './dto/update-footer.dto';
import { FooterService } from './footer.service';
import { Footer } from './schema/footer.schema';

@ApiTags('Footers')
@Controller('cms/footers')
export class FooterController {
  constructor(private readonly footerService: FooterService) {}

  @Permissions(`${CONFIG.MODULES.FOOTERS.id}_${CONFIG.ACTIONS.CREATE}`)
  @Post()
  @ApiOperation({ summary: 'Create a new Footer' })
  async create(@Body() createFooterDto: CreateFooterDto): Promise<Footer> {
    return this.footerService.create(createFooterDto);
  }

  @Permissions(`${CONFIG.MODULES.FOOTERS.id}_${CONFIG.ACTIONS.READ}`)
  @Get()
  @ApiOperation({ summary: 'Footer List' })
  async findAll(
    @Query() query: PageProjectDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Footer>> {
    const { page, limit } = query;
    return this.footerService.findAll(page, limit, filter);
  }

  @Permissions(`${CONFIG.MODULES.FOOTERS.id}_${CONFIG.ACTIONS.READ}`)
  @Get(':id')
  @ApiOperation({ summary: 'Get a Footer by ID' })
  async findOne(@Param('id') id: string): Promise<Footer> {
    return this.footerService.findOne(id);
  }

  @Permissions(`${CONFIG.MODULES.FOOTERS.id}_${CONFIG.ACTIONS.UPDATE}`)
  @Patch(':id')
  @ApiOperation({ summary: 'Update a Footer by ID' })
  async update(
    @Param('id') id: string,
    @Body() updateFooterDto: UpdateFooterDto,
  ): Promise<UpdateFooterResponseDto> {
    return this.footerService.update(id, updateFooterDto);
  }

  @Permissions(`${CONFIG.MODULES.FOOTERS.id}_${CONFIG.ACTIONS.DELETE}`)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete by Footer ID' })
  async remove(@Param('id') id: string) {
    return this.footerService.remove(id);
  }
}
