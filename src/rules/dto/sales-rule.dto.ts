import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SalesruleDto {
  @ApiProperty()
  @Expose()
  rule_id: number;

  @ApiProperty()
  @Expose()
  row_id: number;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiProperty()
  @Expose()
  from_date: Date;

  @ApiProperty()
  @Expose()
  to_date: Date;

  @ApiProperty()
  @Expose()
  uses_per_customer: number;

  @ApiProperty()
  @Expose()
  is_active: number;

  @ApiProperty()
  @Expose()
  conditions_serialized: string;

  @ApiProperty()
  @Expose()
  actions_serialized: string;

  @ApiProperty()
  @Expose()
  simple_action: string;

  @ApiProperty()
  @Expose()
  discount_amount: number;

  @ApiProperty()
  @Expose()
  discount_qty: string;

  @ApiProperty()
  @Expose()
  coupon_type: number;

  @ApiProperty()
  @Expose()
  created_in: number;

  @ApiProperty()
  @Expose()
  updated_in: number;

  @ApiProperty()
  @Expose()
  promo_image: string;

  @ApiProperty()
  @Expose()
  promo_image_large: string;

  @ApiProperty()
  @Expose()
  customer_group_id: string;

  @ApiProperty()
  @Expose()
  customer_group_code: string;
}
