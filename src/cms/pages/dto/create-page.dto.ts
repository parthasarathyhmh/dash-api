import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreatePageDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  slug: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  dtCode: string;

  @ApiProperty({ type: Object, required: false })
  @IsOptional()
  header?: Record<string, any>;

  @ApiProperty({ type: Object, required: false })
  @IsOptional()
  headerCodeSnippet?: Record<string, any>;

  @ApiProperty({ type: Object, required: false })
  @IsOptional()
  meta?: Record<string, any>;

  @ApiProperty({ type: Object, required: false })
  @IsOptional()
  contentBlocks?: Record<string, any>;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  isActive: boolean;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  footerSlug: string;

  @ApiProperty({ type: Object, required: true })
  @IsNotEmpty()
  footerContent: Record<string, any>;

  @ApiProperty({ example: '65fdc9a4c5e4a33b4c2f9876' })
  @IsMongoId()
  @IsNotEmpty()
  projectId: string;
}
