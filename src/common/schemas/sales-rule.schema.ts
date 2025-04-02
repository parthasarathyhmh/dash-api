import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SalesruleDocument = HydratedDocument<Salesrule>;

@Schema({ collection: 'salesrule' })
export class Salesrule {
  @Prop()
  rule_id: number;

  @Prop()
  row_id: string;

  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop()
  from_date: string;

  @Prop()
  to_date: string;

  @Prop()
  uses_per_customer: number;

  @Prop()
  is_active: number;

  @Prop()
  conditions_serialized: string;

  @Prop()
  actions_serialized: string;

  @Prop()
  stop_rules_processing: string;

  @Prop()
  is_advanced: number;

  @Prop()
  product_ids: string;

  @Prop()
  sort_order: number;

  @Prop()
  simple_action: string;

  @Prop()
  discount_amount: number;

  @Prop()
  discount_qty: number;

  @Prop()
  discount_step: number;

  @Prop()
  apply_to_shipping: number;

  @Prop()
  is_rss: number;

  @Prop()
  coupon_type: number;

  @Prop()
  use_auto_generation: number;

  @Prop()
  uses_per_coupon: number;

  @Prop()
  simple_free_shipping: string;

  @Prop()
  created_in: number;

  @Prop()
  updated_in: number;

  @Prop()
  use_for_banner: number;

  @Prop()
  distributor_specific: number;

  @Prop()
  is_fixed_selling_price: number;

  @Prop()
  is_mov_category: number;

  @Prop()
  category_product_selling_price: number;

  @Prop()
  long_description: string;

  @Prop()
  promo_image: string;

  @Prop()
  promo_image_large: string;

  @Prop()
  customer_group_id: string;

  @Prop()
  customer_group_code: string;

  @Prop()
  retailer_code: string;

  @Prop()
  category_ids: number;

  @Prop()
  psr_skus: string;

  @Prop()
  order_position: string;

  @Prop()
  business_type: string;

  @Prop()
  apply_discount_to: string;

  @Prop()
  apr_sku: string;

  @Prop()
  mandatory_free_skus: string;

  @Prop()
  each_free_product_qtys: string;
}

export const SalesruleSchema = SchemaFactory.createForClass(Salesrule);
