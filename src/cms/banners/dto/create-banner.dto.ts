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
  @IsOptional()
  videoUrl: string;

  @ApiProperty()
  @IsOptional()
  videoTitle: string;

  @ApiProperty()
  @IsNotEmpty()
  bannerImage: string;

  @ApiProperty()
  @IsOptional()
  bannerImageUrl: string; // Stores Azure image URL after upload

  @ApiProperty()
  @IsOptional()
  ctaTitle: string;

  @ApiProperty()
  @IsOptional()
  ctaUrl: string;

  @ApiProperty()
  @IsOptional()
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
