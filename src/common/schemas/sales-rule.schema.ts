import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SalesruleDocument = HydratedDocument<Salesrule>;

@Schema({ collection: 'salesrule' })
export class Salesrule {
  @Prop()
  rule_id: number;

  @Prop()
  row_id: number;

  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop()
  from_date: Date;

  @Prop()
  to_date: Date;

  @Prop()
  uses_per_customer: number;

  @Prop()
  is_active: number;

  @Prop()
  conditions_serialized: string;

  @Prop()
  actions_serialized: string;

  @Prop()
  simple_action: string;

  @Prop()
  discount_amount: number;

  @Prop()
  discount_qty: string;

  @Prop()
  coupon_type: number;

  @Prop()
  created_in: number;

  @Prop()
  updated_in: number;

  @Prop()
  promo_image: string;

  @Prop()
  promo_image_large: string;

  @Prop()
  customer_group_id: string;

  @Prop()
  customer_group_code: string;
}

export const SalesruleSchema = SchemaFactory.createForClass(Salesrule);
