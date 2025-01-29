import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class MetaDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  keywords?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  robots?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  charset?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  viewport?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  formatDetection?: string;
}

class HeaderDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  script?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  style?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  codeSnippet?: string;
}

class ContentBlockDto {
  @ApiProperty()
  @IsString()
  type: string;

  @ApiProperty()
  @IsOptional()
  data: Record<string, any>;
}

export class CreatePageDto {
  @ApiProperty()
  @IsString()
  id: string;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty({ type: HeaderDto })
  @ValidateNested()
  @Type(() => HeaderDto)
  @IsOptional()
  header?: HeaderDto;

  @ApiProperty({ type: MetaDto })
  @ValidateNested()
  @Type(() => MetaDto)
  @IsOptional()
  meta?: MetaDto;

  @ApiProperty({ type: [ContentBlockDto] })
  @ValidateNested({ each: true })
  @Type(() => ContentBlockDto)
  @IsOptional()
  contentBlocks?: ContentBlockDto[];

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
