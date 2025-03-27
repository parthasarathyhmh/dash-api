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

  @Prop({ default: Date.now() })
  createdAt: Date;

  @Prop({ default: Date.now() })
  updatedAt: Date;
}

export const DistributorSchema = SchemaFactory.createForClass(Distributor);
