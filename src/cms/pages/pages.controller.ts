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
import { CreatePageDto } from './dto/create-page.dto';
import { UpdatePageDto, UpdatePageResponseDto } from './dto/update-page.dto';
import { PageService } from './pages.service';
import { Page } from './schema/page.schema';

@ApiTags('Pages')
@Controller('cms/pages')
export class PageController {
  constructor(private readonly pageService: PageService) {}

  @Permissions(`${CONFIG.MODULES.PAGES.id}_${CONFIG.ACTIONS.CREATE}`)
  @Post()
  @ApiOperation({ summary: 'Create a new Page' })
  async create(@Body() createPageDto: CreatePageDto): Promise<Page> {
    return this.pageService.create(createPageDto);
  }

  //@Permissions(`${CONFIG.MODULES.PAGES.id}_${CONFIG.ACTIONS.READ}`)
  @Get()
  @ApiOperation({ summary: 'Page List' })
  async findAll(
    @Query() query: PageProjectDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Page>> {
    const { page, limit, projectId } = query;
    return this.pageService.findAll(page, limit, filter);
  }

  @Permissions(`${CONFIG.MODULES.PAGES.id}_${CONFIG.ACTIONS.READ}`)
  @Get(':id')
  @ApiOperation({ summary: 'Get a Page by ID' })
  async findOne(@Param('id') id: string): Promise<Page> {
    return this.pageService.findOne(id);
  }

  @Permissions(`${CONFIG.MODULES.PAGES.id}_${CONFIG.ACTIONS.UPDATE}`)
  @Patch(':id')
  @ApiOperation({ summary: 'Update a Page by ID' })
  async update(
    @Param('id') id: string,
    @Body() updatePageDto: UpdatePageDto,
  ): Promise<UpdatePageResponseDto> {
    return this.pageService.update(id, updatePageDto);
  }

  @Permissions(`${CONFIG.MODULES.PAGES.id}_${CONFIG.ACTIONS.DELETE}`)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a Page by ID' })
  async delete(@Param('id') id: string) {
    return this.pageService.delete(id);
  }
}
