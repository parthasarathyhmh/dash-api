import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Salesrule } from 'src/common/schemas/sales-rule.schema';

export class UpdateSalesRuleDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  from_date?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  to_date?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  uses_per_customer?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  is_active?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  conditions_serialized?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  actions_serialized?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  stop_rules_processing?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  is_advanced?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  product_ids?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  sort_order?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  simple_action?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  discount_amount?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  discount_qty?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  discount_step?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  apply_to_shipping?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  is_rss?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  coupon_type?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  use_auto_generation?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  uses_per_coupon?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  simple_free_shipping?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  use_for_banner?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  distributor_specific?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  is_fixed_selling_price?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  is_mov_category?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  category_product_selling_price?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  long_description?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  promo_image?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  promo_image_large?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  customer_group_id?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  customer_group_code?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  retailer_code?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  category_ids?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  psr_skus?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  order_position?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  business_type?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  apply_discount_to?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  apr_sku?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  mandatory_free_skus?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  each_free_product_qtys?: string;
}

export class UpdateSalesRuleResponse {
  @ApiProperty()
  message: string;

  @ApiProperty()
  rule: Salesrule;
}
