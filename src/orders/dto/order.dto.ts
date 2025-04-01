import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import {
  AppliedCoupon,
  AppliedPromotion,
  CartPrices,
  PaymentMethod,
} from 'src/common/dtos/cart.dto';
import { Item } from 'src/common/dtos/product-dto';
import { CustomerAddressDetails } from 'src/common/schemas/customer.schema';
import {
  Order,
  OrderStatus,
  OrderSyncStatus,
} from 'src/common/schemas/orders.shema';

export class UpdateOrderDto {
  @ApiProperty()
  @IsOptional()
  @IsEnum(OrderSyncStatus)
  magentoSyncStatus?: OrderSyncStatus;

  @ApiProperty()
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @ApiProperty()
  @IsOptional()
  @IsString()
  retailerCode?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  dtCode?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  expectedDeliveryDate?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  orderDate?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  totalItems?: number;

  @ApiProperty({ type: [PaymentMethod] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PaymentMethod) // Helps class-validator recognize the type
  paymentMethods?: PaymentMethod[];

  @ApiProperty()
  @IsOptional()
  @IsArray()
  items?: Item[];

  @ApiProperty()
  @IsOptional()
  orderSummary?: CartPrices;

  @ApiProperty()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AppliedPromotion)
  appliedPromotions?: AppliedPromotion[];

  @ApiProperty()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AppliedCoupon)
  appliedCoupons?: AppliedCoupon[];

  @ApiProperty()
  @IsOptional()
  billingAddress?: CustomerAddressDetails;

  @ApiProperty()
  @IsOptional()
  shippingAddress?: CustomerAddressDetails;

  @ApiProperty()
  @IsOptional()
  @IsString()
  sourceOrders?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  isTelesalesOrder?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  salesRepEmail?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  orderNote?: string;
}

export class UpdateOrderResponse {
  @ApiProperty()
  message: string;

  @ApiProperty()
  order: Order;
}
