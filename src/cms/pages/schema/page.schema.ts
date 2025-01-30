import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PageDocument = HydratedDocument<Page>;

class Meta {
  @Prop({ required: false })
  title?: string;

  @Prop({ required: false })
  description?: string;

  @Prop({ required: false })
  keywords?: string;

  @Prop({ required: false })
  robots?: string;

  @Prop({ required: false })
  charset?: string;

  @Prop({ required: false })
  viewport?: string;

  @Prop({ required: false })
  formatDetection?: string;
}

class Header {
  @Prop({ required: false })
  script?: string;

  @Prop({ required: false })
  style?: string;
}

class ContentBlock {
  @Prop({ required: true })
  type: string;

  @Prop({ type: Object, required: true })
  data: Record<string, any>;
}

@Schema({ timestamps: true, versionKey: false })
export class Page {
  @Prop({ required: true, unique: true })
  id: string;

  @Prop({ required: true })
  name: string;

  @Prop({ type: Header, required: false })
  header?: Header;

  @Prop({ required: false })
  customHeaderScript?: string;

  @Prop({ type: Meta, required: false })
  meta?: Meta;

  @Prop({ type: Object, required: false })
  contentBlocks?: Record<string, ContentBlock>;

  @Prop({ default: false })
  isActive: boolean;

  @Prop({ default: new Date() })
  createdAt: Date;

  @Prop({ default: new Date() })
  updatedAt: Date;
}

export const PageSchema = SchemaFactory.createForClass(Page);
