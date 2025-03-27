import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Distributor } from 'src/common/schemas/distributor.schema';

export class DistributorUpdateDto {
  @ApiProperty()
  @IsOptional()
  @IsNumber()
  isSeller?: number;

  // @ApiProperty()
  // @IsOptional()
  // @IsNumber()
  // sellerId?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  shopUrl?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  shopTitle?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  logoPic?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  distributorCode?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  organizationCode?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  mobileNumber?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  secondaryEmail?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  isOnline?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  paymentSource?: string;
}

export class DistributorResponseDto {
  @ApiProperty()
  message: string;

  @ApiProperty()
  distributor: Distributor;
}
