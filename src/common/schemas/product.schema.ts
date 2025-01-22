import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Category } from './category.schema';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ collection: 'product' })
export class Product {
  @Prop({ required: false })
  sku: string;

  @Prop({ required: false })
  austriaDtSku: string;

  @Prop({ required: false })
  name: string;

  @Prop({ required: false })
  status: number;

  @Prop({ required: false })
  brandName: string;

  @Prop({ required: false })
  brandImage: string;

  @Prop({ type: [{ id: Number, name: String }] })
  category: Category[];

  @Prop({ required: false })
  distributorCode: number;

  @Prop({ required: false })
  thumbnail: string;

  @Prop({ required: false })
  uom: string;

  @Prop({ required: false })
  price: number;

  @Prop({ required: false })
  specialPrice: number;

  @Prop({ required: false })
  isReturnable: number;

  @Prop({ required: false })
  stock: number;
}

export enum StockStatus {
  IN_STOCK = 'IN_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK ',
}

export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.index({ sku: 1 });
