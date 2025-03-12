import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNotEmptyObject,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateProjectDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly workspaceCode: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly name: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  readonly description?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly code: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  readonly slug?: string;

  @ApiProperty()
  @IsObject()
  @IsNotEmpty()
  @IsNotEmptyObject()
  readonly locale: Record<string, any>;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly defaultLocale: string;

  @ApiProperty({ default: false })
  @IsNotEmpty()
  @IsBoolean()
  isActive: boolean;
}
