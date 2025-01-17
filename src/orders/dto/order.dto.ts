import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class OrderDto {
  @ApiProperty()
  @Expose()
  _id: string;

  @ApiProperty()
  @Expose()
  entityId: number;

  @ApiProperty()
  @Expose()
  quoteId: number;

  @ApiProperty()
  @Expose()
  customerId: string;

  @ApiProperty()
  @Expose()
  extOrderId: string;

  @ApiProperty()
  @Expose()
  erpOrderNumber: string;

  @ApiProperty()
  @Expose()
  erpOrderStatus: string;

  @ApiProperty()
  @Expose()
  state: string;

  @ApiProperty()
  @Expose()
  status: string;

  @ApiProperty()
  @Expose()
  couponCode: string;

  @ApiProperty()
  @Expose()
  customerCode: string;

  @ApiProperty()
  @Expose()
  customerEmail: string;

  @ApiProperty()
  @Expose()
  customerFirstname: string;

  @ApiProperty()
  @Expose()
  customerMiddlename: string;

  @ApiProperty()
  @Expose()
  customerLastname: string;

  @ApiProperty()
  @Expose()
  customerGroupId: string;

  @ApiProperty()
  @Expose()
  deliveryCost: number;

  @ApiProperty()
  @Expose()
  deliveryDate: Date;

  @ApiProperty()
  @Expose()
  distributorCode: string;

  @ApiProperty()
  @Expose()
  subtotal: number;

  @ApiProperty()
  @Expose()
  totalItemCount: number;

  @ApiProperty()
  @Expose()
  grandTotal: number;
}
