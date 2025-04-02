import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { IV, PriceAtAddress, StockInterface, Types } from '../dtos/product-dto';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ collection: 'product', versionKey: false, timestamps: true })
export class Product {
  @Prop()
  sku: string;

  @Prop()
  austriaDtSku: string;

  @Prop()
  name: string;

  @Prop()
  category: IV[];

  @Prop()
  isFeatured: boolean;

  @Prop()
  bestSeller: boolean;

  @Prop()
  new: boolean;

  @Prop()
  image: string;

  @Prop()
  thumbnail: string;

  @Prop()
  smallImage: string;

  @Prop()
  price: number;

  @Prop()
  specialPrice: number;

  @Prop()
  status: number;

  @Prop()
  brandImage: string;

  @Prop()
  shortDescription: string;

  @Prop()
  quantity: number;

  @Prop()
  brands: string;

  @Prop()
  minSaleQty: number;

  @Prop()
  maxSaleQty: number;

  @Prop()
  tags: StockInterface[];

  @Prop()
  type: Types[];

  @Prop()
  distributorCode: string;

  @Prop()
  quantityAndStockStatus: number;

  @Prop()
  priceAtDefaultAddress: number;

  @Prop()
  priceAtAddress: PriceAtAddress;

  @Prop()
  urlPath: string;

  @Prop()
  urlKey: string;

  @Prop()
  brandName: string;

  @Prop()
  createdAt: string;

  @Prop({
    set: (value: Date) =>
      new Date(value).toISOString().replace('T', ' ').substring(0, 19),
  })
  updatedAt: string;

  @Prop()
  entityId: number;

  @Prop()
  attributeSetId: number;

  @Prop()
  typeId: string;

  @Prop()
  rowId: number;

  @Prop({ default: Date.now() })
  createdIn: number;

  @Prop({ default: Date.now() })
  updatedIn: number;

  @Prop()
  optionsContainer: string;

  @Prop()
  isReturnable: number;

  @Prop()
  pricePerUnit: number;

  @Prop()
  specialFromDate: string;

  @Prop()
  specialToDate: string;

  @Prop()
  organizationCode: number;

  @Prop()
  eanId: number;

  @Prop()
  uom: string;

  @Prop()
  specialPricePerUnit: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
