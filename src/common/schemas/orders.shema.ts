import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

@Schema({ collection: 'order' })
export class Order {
  @Prop({ required: false, type: String })
  customerId: string;

  @Prop({ required: true })
  entityId: number;

  @Prop({ required: true })
  quoteId: number;

  @Prop({ required: false })
  extOrderId: string;

  @Prop({ required: false })
  erpOrderNumber: string;

  @Prop({ required: false })
  erpOrderStatus: string;

  @Prop({ required: false, default: '' })
  state: string;

  @Prop({ required: true })
  status: string;

  @Prop({ required: true })
  couponCode: string;

  @Prop({ required: true })
  customerCode: string;

  @Prop({ required: true })
  customerEmail: string;

  @Prop({ required: true })
  customerFirstname: string;

  @Prop({ required: true })
  customerMiddlename: string;

  @Prop({ required: true })
  customerLastname: string;

  @Prop({ required: true })
  customerGroupId: string;

  @Prop({ required: false })
  deliveryCost: number;

  @Prop({ required: false })
  deliveryDate: Date;

  @Prop({ required: true })
  distributorCode: string;

  @Prop({ required: true })
  subtotal: number;

  @Prop({ required: false })
  totalItemCount: number;

  @Prop({ required: false })
  grandTotal: number;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
