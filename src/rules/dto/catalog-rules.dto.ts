import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator';
import { Catalogrule } from 'src/common/schemas/catalog-rule.schema';

export class UpdateCatalogruleDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  ruleName?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  distributorCode?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  retailerCode?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  businessType?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  categoryIds?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  skus?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  erpRuleId?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  promoImage?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  promoImageLarge?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  promotionGroup?: string;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  @Transform(({ value }) => (value ? new Date(value) : null))
  fromDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  @Transform(({ value }) => (value ? new Date(value) : null))
  toDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsString()
  ruleAction?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  ruleActionAmount?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  priority?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  status?: number;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  createdAt?: Date;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  updatedAt?: Date;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  groupId?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  promoName?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  groupImageDesktop?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  groupImageMobile?: string;
}

export class UpdateCatalogResponse {
  @ApiProperty()
  message: string;

  @ApiProperty()
  rule: Catalogrule;
}
