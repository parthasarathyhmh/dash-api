import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { ApiConsumes, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { FastifyRequest } from 'fastify';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { BannerService } from './banners.service';
import { CreateBannerDto } from './dto/create-banner.dto';
import { Banner } from './schema/banner.schema';

@ApiTags('CMS/Banners')
@Controller('cms/banners')
export class BannerController {
  constructor(
    private readonly bannerService: BannerService,
    private readonly azureStorageService: AzureStorageService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new banner' })
  @ApiConsumes('multipart/form-data')
  async create(@Req() request: FastifyRequest): Promise<any> {
    const fields: Record<string, string> = {};
    let fileBuffer: Buffer | null = null;
    let fileName: string | null = null;
    let mimeType: string | null = null;
    let bannerImageUrl: string | null = null;
    let bannerMobileImageUrl: string | null = null;

    // Parse multipart form data correctly
    for await (const part of request.parts()) {
      if (part.file) {
        // Handle file
        if (part.fieldname === 'bannerImage') {
          // For bannerImage
          fileBuffer = await part.toBuffer();
          fileName = part.filename;
          mimeType = part.mimetype;
          bannerImageUrl = await this.azureStorageService.uploadFile(
            fileBuffer,
            fileName,
            mimeType,
          );
        } else if (part.fieldname === 'bannerMobileImage') {
          // For bannerMobileImage
          fileBuffer = await part.toBuffer();
          fileName = part.filename;
          mimeType = part.mimetype;
          bannerMobileImageUrl = await this.azureStorageService.uploadFile(
            fileBuffer,
            fileName,
            mimeType,
          );
        }
      } else {
        // Handle fields
        fields[part.fieldname] = (part as any).value || '';
      }
    }

    // Ensure both images are uploaded
    if (!bannerImageUrl || !bannerMobileImageUrl) {
      throw new BadRequestException('Both banner images are required');
    }

    console.log('Form Fields:', fields);

    // Convert fields into DTO format
    const bannerData: Partial<CreateBannerDto> = {
      distributorCode: fields['distributorCode'],
      sellerId: fields['sellerId']
        ? parseInt(fields['sellerId'], 10)
        : undefined,
      bannerType: fields['bannerType'] as any, // Cast to enum if necessary
      videoUrl: fields['videoUrl'],
      videoTitle: fields['videoTitle'],
      ctaTitle: fields['ctaTitle'],
      ctaUrl: fields['ctaUrl'],
      bannerName: fields['bannerName'],
      bannerCategory: fields['bannerCategory']
        ? parseInt(fields['bannerCategory'], 10)
        : undefined,
      bannerLocation: fields['bannerLocation'] as any, // Cast to enum if necessary
      bannerText: fields['bannerText'] || '',
      bannerMobileImage: bannerMobileImageUrl, // Store mobile image URL
      isActive: fields['isActive'] === '1', // Convert to boolean
      bannerImageUrl: bannerImageUrl, // Use uploaded image URL
      bannerImage: bannerImageUrl,
    };

    // Store in the database
    const newBanner = await this.bannerService.create(
      bannerData as CreateBannerDto,
    );

    return {
      message: 'Banner created successfully',
      banner: newBanner,
    };
  }

  @Get()
  @ApiOperation({ summary: 'Banner List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Banner>> {
    const { page, limit } = query;
    return this.bannerService.findAll(page, limit, filter);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a banner by ID' })
  @ApiParam({ name: 'id', type: String })
  async findOne(@Param('id') id: string): Promise<Banner> {
    return this.bannerService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a banner by ID' })
  @ApiParam({ name: 'id', type: String })
  async update(
    @Param('id') id: string,
    @Body() updateBannerDto: Partial<CreateBannerDto>,
  ): Promise<Banner> {
    return this.bannerService.update(id, updateBannerDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a banner by ID' })
  @ApiParam({ name: 'id', type: String })
  async remove(@Param('id') id: string): Promise<void> {
    return this.bannerService.remove(id);
  }
}
