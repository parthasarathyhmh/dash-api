import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import {
  AppliedCoupon,
  AppliedPromotion,
  CartPrices,
  PaymentMethod,
} from '../dtos/cart.dto';
import { Item } from '../dtos/product-dto';
import { CustomerAddressDetails } from './customer.schema';

export type OrderDocument = HydratedDocument<Order>;

export enum OrderStatus {
  pending = 'Pending',
  processing = 'Processing',
  failed = 'Failed',
  cancelled = 'Cancelled',
  delivered = 'Delivered',
}

export enum OrderSyncStatus {
  published = 'Published',
  processing = 'Processing',
  completed = 'Completed',
  failed = 'Failed',
}

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: false, type: String })
  customerId: string;

  // This will store magento order number
  @Prop({ required: false, default: '' })
  magentoOrderNo: string;

  @Prop({ required: false, default: OrderStatus.failed, enum: OrderSyncStatus })
  magentoSyncStatus: string;

  @Prop({ required: false, enum: OrderStatus })
  status: string;

  @Prop({ required: false })
  retailerCode: string;

  @Prop({ required: false })
  dtCode: string;

  @Prop({ required: true })
  expectedDeliveryDate: string;

  @Prop({ required: true })
  orderDate: string;

  @Prop({ required: true })
  totalItems: number;

  @Prop({ required: true, type: [PaymentMethod] })
  paymentMethods: PaymentMethod[];

  @Prop({ required: true })
  items: Item[];

  @Prop({ required: true, type: CartPrices })
  orderSummary: CartPrices;

  @Prop({ required: false, default: [], type: AppliedPromotion })
  appliedPromotions: AppliedPromotion[];

  @Prop({ required: false })
  appliedCoupons: AppliedCoupon[];

  @Prop({ required: true, type: CustomerAddressDetails })
  billingAddress: CustomerAddressDetails;

  @Prop({ required: true, type: CustomerAddressDetails })
  shippingAddress: CustomerAddressDetails;

  @Prop({ required: false })
  sourceOrders: string;

  @Prop({ required: false })
  isTelesalesOrder: number;

  @Prop({ required: false })
  salesRepEmail: string;

  @Prop({ required: false })
  orderNote: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
