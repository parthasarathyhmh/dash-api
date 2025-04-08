import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SystemconfigDocument = HydratedDocument<Systemconfig>;

@Schema({ timestamps: true, versionKey: false })
export class Systemconfig {
  @Prop({ required: true })
  field: string;

  @Prop({ required: true })
  value: string;
}

export const SystemconfigSchema = SchemaFactory.createForClass(Systemconfig);
