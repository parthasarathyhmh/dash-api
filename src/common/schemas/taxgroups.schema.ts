import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TaxgroupDocument = HydratedDocument<Taxgroups>;

@Schema()
export class Taxgroups {
  @Prop()
  _id: string;

  @Prop()
  taxGroup: string;

  @Prop()
  retailerCode: number;
}

export const TaxgroupsSchema = SchemaFactory.createForClass(Taxgroups);
