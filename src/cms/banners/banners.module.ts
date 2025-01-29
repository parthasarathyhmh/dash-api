import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { BannerController } from './banners.controller';
import { BannerService } from './banners.service';
import { BannerSchema } from './schema/banner.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Banner', schema: BannerSchema }]),
  ],
  providers: [BannerService, PaginationService, AzureStorageService],
  controllers: [BannerController],
})
export class BannersModule {}
