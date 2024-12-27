import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema()
export class Product {
  @Prop({ required: false, index: true })
  sku: string;

  @Prop({ required: false })
  name: string;

  @Prop({ required: false })
  stock_status: StockStatus;

  @Prop({ required: false })
  thumbnail: [];

  @Prop({ required: false })
  packaging: string;

  @Prop({})
  quantity: number;
}

export enum StockStatus {
  IN_STOCK = 'IN_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK ',
}

export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.index({ sku: 1 });
