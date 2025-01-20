import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RoutingDocument = HydratedDocument<Routing>;

@Schema({ collection: 'routing' })
export class Routing {
  @Prop()
  _id: string;

  @Prop()
  soldTo: string;

  @Prop()
  endDate: string[];
}

export const RoutingSchema = SchemaFactory.createForClass(Routing);
