import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DistributorDocument = HydratedDocument<Distributor>;

@Schema({ collection: 'distributor', versionKey: false, timestamps: true })
export class Distributor {
  @Prop()
  entityId: number;

  @Prop()
  isSeller: number;

  @Prop()
  sellerId: number;

  @Prop()
  paymentSource: string;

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
  createdAt: string;

  @Prop({
    set: (value: Date) =>
      new Date(value).toISOString().replace('T', ' ').substring(0, 19),
  })
  updatedAt: string;
}

export const DistributorSchema = SchemaFactory.createForClass(Distributor);
