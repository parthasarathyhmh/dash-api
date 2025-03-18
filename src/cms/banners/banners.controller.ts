import {
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseInterceptors,
} from '@nestjs/common';
import { ApiConsumes, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { FastifyRequest } from 'fastify';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { CONFIG } from 'src/common/config/constants';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { MultipartInterceptor } from 'src/common/interceptor/multipart.interceptor';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { BannerService } from './banners.service';
import { Banner } from './schema/banner.schema';

@ApiTags('Banners')
@Controller('cms/banners')
export class BannerController {
  constructor(
    private readonly bannerService: BannerService,
    private readonly azureStorageService: AzureStorageService,
  ) {}

  @Permissions(`${CONFIG.MODULES.BANNERS.id}_${CONFIG.ACTIONS.CREATE}`)
  @Post()
  @ApiOperation({ summary: 'Create a new banner' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(MultipartInterceptor)
  async create(@Req() request: FastifyRequest): Promise<any> {
    const body = request.body as {
      fields: Record<string, any>;
      files: Record<string, any>;
    };
    return this.bannerService.processBanner(body, 'create');
  }

  @Permissions(`${CONFIG.MODULES.BANNERS.id}_${CONFIG.ACTIONS.READ}`)
  @Get()
  @ApiOperation({ summary: 'Banner List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Banner>> {
    const { page, limit } = query;
    return this.bannerService.findAll(page, limit, filter);
  }

  @Permissions(`${CONFIG.MODULES.BANNERS.id}_${CONFIG.ACTIONS.READ}`)
  @Get(':id')
  @ApiOperation({ summary: 'Get a banner by ID' })
  @ApiParam({ name: 'id', type: String })
  async findOne(@Param('id') id: string): Promise<Banner> {
    return this.bannerService.findOne(id);
  }

  @Permissions(`${CONFIG.MODULES.BANNERS.id}_${CONFIG.ACTIONS.UPDATE}`)
  @Patch(':id')
  @UseInterceptors(MultipartInterceptor)
  async update(
    @Param('id') bannerId: string,
    @Req() request: FastifyRequest,
  ): Promise<any> {
    const body = request.body as {
      fields: Record<string, any>;
      files: Record<string, any>;
    };
    return this.bannerService.processBanner(body, 'update', bannerId);
  }

  @Permissions(`${CONFIG.MODULES.BANNERS.id}_${CONFIG.ACTIONS.DELETE}`)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a banner by ID' })
  @ApiParam({ name: 'id', type: String })
  async remove(@Param('id') id: string): Promise<void> {
    return this.bannerService.remove(id);
  }
}
