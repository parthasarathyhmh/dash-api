import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Exclude } from 'class-transformer';
import { HydratedDocument } from 'mongoose';

export type CustomerDocument = HydratedDocument<Customer>;

export class CustomerAddressDetails {
  @Prop()
  street: string;

  @Prop()
  city: string;

  @Prop()
  postcode: string;

  @Prop()
  countryId: string;

  @Prop()
  company: string;

  @Prop()
  telephone: string;
}

export const addressObjectSchema = SchemaFactory.createForClass(
  CustomerAddressDetails,
);

@Schema({ collection: 'customer', versionKey: false, timestamps: true })
export class Customer {
  @Prop({ required: false })
  @Exclude()
  customerId: number;

  @Prop({ required: false })
  prefix: string;

  @Prop({ required: true })
  firstName: string;

  @Prop({ required: false })
  middleName: string;

  @Prop({ required: true })
  lastName: string;

  @Prop({ unique: [true, 'Duplicate Email Id'] })
  email: string;

  @Prop()
  mobile: string;

  @Prop()
  countryCode: number;

  @Prop({ required: false })
  dtCode: string;

  @Prop({ required: true })
  consentAge: number;

  @Prop({ required: true })
  consentPrivacy: number;

  @Prop({ required: false })
  consentMobileCommunication: number;

  @Prop({ required: false })
  consentEmailCommunication: number;

  @Prop({ required: true })
  customerAddressDefault: CustomerAddressDetails;

  @Prop({ required: false })
  failuresNum: number;

  @Prop()
  createdAt: string;

  @Prop({
    set: (value: Date) =>
      new Date(value).toISOString().replace('T', ' ').substring(0, 19),
  })
  updatedAt: string;

  @Prop()
  isActive: number;

  @Prop()
  defaultBilling: number;

  @Prop()
  defaultShipping: number;

  @Prop()
  businessName: string;

  @Prop()
  createdIn: string;

  @Prop()
  taxVat: string;

  @Prop()
  retailerCode: string;

  @Prop()
  minimumOrderQty: number;

  @Prop()
  consentPostCommunication: number;

  @Prop()
  dtCommunicationEmails: number;

  @Prop()
  dtCommunicationPost: number;
}

export const CustomerSchema = SchemaFactory.createForClass(Customer);
