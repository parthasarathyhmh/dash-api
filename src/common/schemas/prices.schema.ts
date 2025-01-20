import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PriceDocument = HydratedDocument<Price>;

@Schema()
export class Price {
  @Prop({ index: true })
  sku: string;

  @Prop({ index: true })
  price_group: string;

  @Prop()
  price: number;

  @Prop()
  ecc_discount: number;
}

export const PriceSchema = SchemaFactory.createForClass(Price);
PriceSchema.index({ price_group: 1, sku: 1 });
