import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TaxDocument = HydratedDocument<Tax>;

@Schema()
export class Tax {
  @Prop()
  sku: string;

  @Prop()
  taxGroup: string;

  @Prop()
  taxAmount: number;
}

export const TaxSchema = SchemaFactory.createForClass(Tax);
