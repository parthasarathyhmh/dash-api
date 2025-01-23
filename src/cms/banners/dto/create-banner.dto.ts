import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { BannerLocation, BannerType } from '../schema/banner.schema';

export class CreateBannerDto {
  @ApiProperty()
  @IsNotEmpty()
  distributorCode: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  sellerId: number;

  @ApiProperty()
  @IsEnum(BannerType)
  bannerType: BannerType;

  @ApiProperty()
  @IsNotEmpty()
  videoUrl: string;

  @ApiProperty()
  @IsNotEmpty()
  videoTitle: string;

  @ApiProperty()
  @IsNotEmpty()
  bannerImage: string;

  @ApiProperty()
  @IsNotEmpty()
  bannerImageUrl: string;

  @ApiProperty()
  @IsNotEmpty()
  ctaTitle: string;

  @ApiProperty()
  @IsNotEmpty()
  ctaUrl: string;

  @ApiProperty()
  @IsNotEmpty()
  bannerName: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  bannerCategory: number;

  @ApiProperty()
  @IsEnum(BannerLocation)
  bannerLocation: BannerLocation;

  @ApiProperty()
  @IsOptional()
  bannerText?: string;

  @ApiProperty()
  @IsOptional()
  bannerMobileImage?: string;

  @ApiProperty()
  @IsNotEmpty()
  isActive: boolean;
}
