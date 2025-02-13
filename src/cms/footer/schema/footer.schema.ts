import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type FooterDocument = HydratedDocument<Footer>;

class MenuItem {
  @Prop({ required: true })
  label: string;

  @Prop({ required: true })
  link: string;

  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  targetBlank: boolean;

  @Prop({ required: false })
  value?: string;
}

class FooterColumn {
  @Prop({ required: true })
  position: number;

  @Prop({ required: true })
  coulmsName: string;

  @Prop({ type: [MenuItem], required: false })
  menues?: MenuItem[];

  @Prop({ type: Object, required: false })
  text?: { content: string };
}

@Schema({ timestamps: true, versionKey: false })
export class Footer {
  @Prop({ required: true, unique: true })
  slug: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  footerColumn: number;

  @Prop({ type: [FooterColumn], required: false })
  footer?: FooterColumn[];

  @Prop({ type: Object, required: false })
  footerCodeSnippet?: { customScript: string };

  @Prop({ default: false })
  isActive: boolean;
}

export const FooterSchema = SchemaFactory.createForClass(Footer);
