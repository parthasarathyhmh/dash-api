import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type PageDocument = HydratedDocument<Page>;

@Schema({ timestamps: true, versionKey: false })
export class Page {
  @Prop({ required: true, unique: false })
  slug: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  dtCode: string;

  @Prop({ type: Object, required: false })
  header?: Record<string, any>;

  @Prop({ type: Object, required: false })
  headerCodeSnippet?: Record<string, any>;

  @Prop({ type: Object, required: false })
  meta?: Record<string, any>;

  @Prop({ type: Object, required: false })
  contentBlocks?: Record<string, any>;

  @Prop({ default: false })
  isActive: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Footer', required: false })
  footer?: Types.ObjectId;

  @Prop({ type: Object, required: false })
  footerContent?: Record<string, any>;
}

export const PageSchema = SchemaFactory.createForClass(Page);
