import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PricegroupsDocument = HydratedDocument<Pricegroups>;

@Schema()
export class Pricegroups {
  @Prop({ index: true })
  price_group: string;

  @Prop({ type: [String] })
  retailer_code: string[];
}

export const PricegroupsSchema = SchemaFactory.createForClass(Pricegroups);
PricegroupsSchema.index({ price_group: 1 });
