import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class MenuItemDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  label: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  link: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  type: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsBoolean()
  targetBlank: boolean;

  @ApiProperty()
  @IsOptional()
  @IsString()
  value?: string;
}

class FooterColumnDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  position: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  coulmsName: string;

  @ApiProperty({ type: [MenuItemDto] })
  @ValidateNested({ each: true })
  @Type(() => MenuItemDto)
  @IsOptional()
  menues?: MenuItemDto[];

  @ApiProperty()
  @IsOptional()
  text?: { content: string };
}

class FooterCodeSnippetDto {
  @IsString()
  @IsOptional()
  customScript?: string;
}

export class CreateFooterDto {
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

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  footerColumn: number;

  @ApiProperty({ type: [FooterColumnDto] })
  @ValidateNested({ each: true })
  @Type(() => FooterColumnDto)
  @IsOptional()
  footer?: FooterColumnDto[];

  @ApiProperty()
  @IsOptional()
  @ValidateNested()
  @Type(() => FooterCodeSnippetDto)
  footerCodeSnippet?: FooterCodeSnippetDto;

  @ApiProperty()
  @IsNotEmpty()
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({ example: '65fdc9a4c5e4a33b4c2f9876' })
  @IsMongoId()
  @IsNotEmpty()
  projectId: string;
}
