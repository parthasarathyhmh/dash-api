import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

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
  @IsOptional()
  footerSlug: string;

  @ApiProperty({ type: Object, required: false })
  @IsOptional()
  footerContent?: Record<string, any>;
}
