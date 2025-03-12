import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNotEmptyObject,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateWorkspaceDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  code: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiProperty({ type: Object })
  @IsNotEmpty()
  @IsObject()
  @IsNotEmptyObject()
  locale: Record<string, any>;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  defaultLocale: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  sapLandscape: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  isdCode: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  currency: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  sponser: string;

  @ApiProperty({ default: false })
  @IsNotEmpty()
  @IsBoolean()
  isActive: boolean;
}
