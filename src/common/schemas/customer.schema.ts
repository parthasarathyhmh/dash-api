import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Exclude } from 'class-transformer';
import { HydratedDocument } from 'mongoose';

export type CustomerDocument = HydratedDocument<Customer>;

export class CustomerAddressDetails {
  @Prop({ required: false })
  customerNumber: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  businessName: string;

  @Prop({ required: true })
  street: string;

  @Prop({ required: false })
  city: string;

  @Prop({ required: false })
  country: string;

  @Prop({ required: true })
  defaultAddress: boolean;
}

export const addressObjectSchema = SchemaFactory.createForClass(
  CustomerAddressDetails,
);

@Schema({ collection: 'customer', versionKey: false })
export class Customer {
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

  @Prop({ required: true })
  mobile: string;

  //   @Prop({ required: true })
  //   passwordHash: string;

  //   @Prop()
  //   paymentType: string;

  @Prop({ required: true })
  countryCode: string;

  //   @Prop()
  //   dealer: string;

  @Prop({ required: false })
  dtCode: string;

  //   @Prop({ required: true })
  //   zipcode: string;

  @Prop({ required: true })
  consentAge: boolean;

  @Prop({ required: true })
  consentPrivacy: boolean;

  @Prop({ required: false })
  consentMobileCommunication: boolean;

  @Prop({ required: false })
  consentEmailCommunication: boolean;

  @Prop({ required: true })
  customerAddressDefault: CustomerAddressDetails;

  //   @Prop({ required: false })
  //   salesOrganization: string;

  //   @Prop({ required: false })
  //   distributionChannel: string;

  //   @Prop({ required: false })
  //   division: string;

  //   @Prop({ required: false })
  //   customerSegment: string[];

  //   @Prop({ required: false })
  //   customerGroup: string;

  //   @Prop({ required: false })
  //   priceGroup: string;

  //   @Prop({ required: false })
  //   taxGroup: string;

  //   @Prop({ required: false })
  //   territory: string;

  //   @Prop({ required: false })
  //   retailerCode: string;

  @Prop({ required: false })
  @Exclude()
  failuresNum: number;

  //   @Prop({ required: false })
  //   @Exclude()
  //   firstFailure: string;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;

  //   @Prop()
  //   isAdmin: boolean;

  //   @Prop()
  //   companyId: string;

  //   @Prop()
  //   updatedAt: string;

  @Prop()
  isActive: boolean;

  @Prop()
  defaultBilling: number;

  @Prop()
  defaultShipping: number;
}

export const CustomerSchema = SchemaFactory.createForClass(Customer);
