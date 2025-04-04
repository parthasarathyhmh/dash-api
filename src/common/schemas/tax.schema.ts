import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TaxDocument = HydratedDocument<Tax>;

@Schema({ collection: 'taxrate' })
export class Tax {
  @Prop()
  taxClassId: number;

  @Prop()
  taxClassName: string;

  @Prop()
  taxRate: number;

  @Prop()
  taxRateCode: string;

  @Prop()
  taxCountryId: string;

  @Prop()
  taxCalculationId: number;

  @Prop()
  customerTaxClassId: number;

  @Prop()
  productTaxClassId: number;
}

export const TaxSchema = SchemaFactory.createForClass(Tax);
