import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CreateBannerDto } from './dto/create-banner.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';
import { Banner, BannerDocument } from './schema/banner.schema';

@Injectable()
export class BannerService {
  constructor(
    @InjectModel(Banner.name)
    private readonly bannerModel: Model<BannerDocument>,
    private readonly paginationService: PaginationService,
    private readonly azureStorageService: AzureStorageService,
  ) {}

  async create(createBannerDto: CreateBannerDto): Promise<Banner> {
    const banner = new this.bannerModel(createBannerDto);
    return banner.save();
  }

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Banner>> {
    return this.paginationService.paginate(
      this.bannerModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string): Promise<Banner> {
    const banner = await this.bannerModel.findById(id).exec();
    if (!banner) {
      throw new NotFoundException(`Banner with ID "${id}" not found`);
    }
    return banner;
  }

  async update(id: string, updateBannerDto: UpdateBannerDto): Promise<Banner> {
    const updatedBanner = await this.bannerModel
      .findByIdAndUpdate(id, updateBannerDto, { new: true })
      .exec();

    if (!updatedBanner) {
      throw new NotFoundException(`Banner with ID "${id}" not found`);
    }

    return updatedBanner;
  }

  async remove(id: string): Promise<void> {
    const deletedBanner = await this.bannerModel.findByIdAndDelete(id).exec();
    if (!deletedBanner) {
      throw new NotFoundException(`Banner with ID "${id}" not found`);
    }
  }

  async processBanner(
    body: { fields: Record<string, any>; files: Record<string, any> },
    action: 'create' | 'update',
    bannerId?: string,
  ) {
    const { fields, files } = body;
    let bannerData: Partial<CreateBannerDto | UpdateBannerDto> = {
      ...fields,
      isActive: fields.isActive === '1' ? 1 : 0,
    };

    // Parse numeric fields only if they exist in the payload
    if (fields.sellerId) {
      bannerData.sellerId = parseInt(fields.sellerId, 10);
    }

    if (fields.bannerCategory) {
      bannerData.bannerCategory = parseInt(fields.bannerCategory, 10);
    }

    // Handle image upload only if files are provided
    if (files.bannerImage) {
      const bannerImageUrl = await this.azureStorageService.uploadFile(
        files.bannerImage.buffer,
        files.bannerImage.filename,
        files.bannerImage.mimetype,
        'banners',
      );
      bannerData.bannerImageUrl = bannerImageUrl;
      bannerData.bannerImage = bannerImageUrl;
    }

    if (files.bannerMobileImage) {
      const bannerMobileImageUrl = await this.azureStorageService.uploadFile(
        files.bannerMobileImage.buffer,
        files.bannerMobileImage.filename,
        files.bannerMobileImage.mimetype,
        'banners',
      );
      bannerData.bannerMobileImage = bannerMobileImageUrl;
    }

    // Remove any fields that are `undefined` or `null`
    bannerData = Object.fromEntries(
      Object.entries(bannerData).filter(
        ([_, v]) => v !== undefined && v !== null,
      ),
    );

    // Call the correct service method
    const banner =
      action === 'create'
        ? await this.create(bannerData as CreateBannerDto)
        : await this.update(bannerId, bannerData as UpdateBannerDto);

    return {
      message: `Banner ${action}d successfully`,
      banner,
    };
  }
}
