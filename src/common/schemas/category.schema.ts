import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CategoryDocument = HydratedDocument<Category>;

@Schema({ collection: 'category' })
export class Category {
  @Prop({ required: true })
  id: number;

  @Prop({ required: true })
  parent_id: number;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  url_key: string;

  @Prop({ required: true })
  is_active: number;

  @Prop({ required: true })
  include_in_menu: boolean;

  @Prop({ required: true })
  position: number;

  @Prop({ required: true })
  level: number;

  @Prop({ required: true })
  product_count: number;

  @Prop({ required: true })
  children_count: number;

  @Prop({ required: true })
  is_anchor: number;

  @Prop({ required: true })
  path: string;

  @Prop({ required: true })
  category_products: string;

  @Prop({ type: [Object], default: [] })
  children?: Category[];
}

export const CategorySchema = SchemaFactory.createForClass(Category);
