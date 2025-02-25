import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DistributorDocument = HydratedDocument<Distributor>;

@Schema({ collection: 'distributor', versionKey: false })
export class Distributor {
  @Prop()
  isSeller: number;

  @Prop()
  sellerId: number;

  @Prop()
  bannerPic: string;

  @Prop()
  shopUrl: string;

  @Prop()
  shopTitle: string;

  @Prop()
  logoPic: string;

  @Prop()
  distributorCode: string;

  @Prop()
  organizationCode: string;

  @Prop()
  mobileNumber: number;

  @Prop()
  secondaryEmail: string;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
}

export const DistributorSchema = SchemaFactory.createForClass(Distributor);
