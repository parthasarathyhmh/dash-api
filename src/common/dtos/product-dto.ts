import { Prop } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { AppliedRule, CatalogDiscount } from './cart.dto';

export enum CrossSellType {
  Featured = 'featured',
  Recommended = 'recommended',
  TopSelling = 'topselling',
  New = 'new',
  Promotions = 'promotions',
}

export class Price {
  currency: string;
  value: number;
}

export class ItemPrice {
  regularPrice: Price;
  finalPrice: Price;
  discount?: Price;
}
export class ItemPrices {
  regularPrice: Price;
  finalPrice: Price;
  discount?: Price;
  tax?: Price;
  taxPercent?: number;
}

export class UnitPrice {
  currency: string;
  value: number;
  unit: string;
}

export class Item {
  @ApiProperty()
  sku: string;

  @ApiProperty()
  austriaDtSku: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  stockStatus: string;

  @ApiProperty()
  categories: string[];

  @ApiProperty()
  stockQuantity: number;

  @ApiProperty()
  cartItemQuantity: number;

  @ApiProperty()
  discountQuantity: number;

  @ApiProperty()
  prices: ItemPrices;

  @ApiProperty()
  unitPrice?: UnitPrice;

  @ApiProperty()
  thumbnail: string;

  @ApiProperty()
  image: string;

  @ApiProperty()
  smallImage: string;

  @ApiProperty()
  cartItemTotal: ItemPrice;

  @ApiProperty()
  cartItemDiscount: Price;

  @ApiProperty()
  type?: string;

  @ApiProperty({ required: false, default: [] })
  ruleName?: CatalogDiscount[];

  @ApiProperty()
  dtCode: string;

  @ApiProperty({ default: [], required: false, type: AppliedRule })
  appliedRules?: AppliedRule[];

  @ApiProperty()
  slug?: string;
}

export class IV {
  @Prop()
  id: string;

  @Prop()
  name: string;

  @Prop()
  urlKey: string;
}

export class StockInterface {
  @Prop()
  id: number;

  @Prop()
  name: string;

  @Prop()
  url: string;
}

export class Types {
  @Prop()
  code: string;

  @Prop()
  name: string;

  @Prop()
  url: string;
}

export class PriceAtAddress {
  [key: string]: number;
}

export type CrossSellList = Partial<Record<CrossSellType, Item[]>>;
