import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { Price } from './product-dto';

export class PaymentMethod {
  @ApiProperty()
  @IsString()
  code: string;

  @ApiProperty()
  @IsString()
  title: string;
}

export class CatalogDiscount {
  discount: string;
  ruleId: number;
  ruleName: string;
}

export enum DiscountType {
  Fixed = 'fixed',
  Relative = 'relative',
  Percent = 'percent',
  Free = 'free',
}

export class AppliedRule {
  id: number;
  name: string;
  type: DiscountType;
  percent?: number;
  discount?: number;
}

export class CartPrices {
  subtotal: Price;
  totalDiscount: Price;
  deliveryCost: Price;
  subtotalExcludingTax: Price;
  subtotalIncludingTax: Price;
  deliveryTax: Price;
  appliedTaxes: Price;
  grandTotal: Price;
}

export class AppliedPromotion {
  @ApiProperty({ example: 'Get 15% off' })
  title: string;

  @ApiProperty({ example: '12' })
  id: number;
}

export class AppliedCoupon {
  @ApiProperty({ example: 'Try new and get 10% off' })
  title: string;

  @ApiProperty({ example: 'TRYNEW' })
  code?: string;

  @ApiProperty({ example: '10' })
  id: number;
}
