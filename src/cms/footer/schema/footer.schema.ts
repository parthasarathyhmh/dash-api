import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { Project } from 'src/project/schema/project.schema';

export type FooterDocument = HydratedDocument<Footer>;

class MenuItem {
  @ApiProperty()
  @Prop({ required: true })
  label: string;

  @ApiProperty()
  @Prop({ required: true })
  link: string;

  @ApiProperty()
  @Prop({ required: true })
  type: string;

  @ApiProperty()
  @Prop({ required: true })
  targetBlank: boolean;

  @ApiProperty()
  @Prop({ required: false })
  value?: string;
}

class FooterColumn {
  @ApiProperty()
  @Prop({ required: true })
  position: number;

  @ApiProperty()
  @Prop({ required: true })
  coulmsName: string;

  @ApiProperty()
  @Prop({ type: [MenuItem], required: false })
  menues?: MenuItem[];

  @ApiProperty()
  @Prop({ type: Object, required: false })
  text?: { content: string };
}

@Schema({ timestamps: true, versionKey: false })
export class Footer {
  @ApiProperty()
  @Prop({ required: true, unique: true })
  slug: string;

  @ApiProperty()
  @Prop({ required: true })
  name: string;

  @ApiProperty()
  @Prop()
  dtCode: string;

  @ApiProperty()
  @Prop({ required: true })
  footerColumn: number;

  @ApiProperty()
  @Prop({ type: [FooterColumn], required: false })
  footer?: FooterColumn[];

  @ApiProperty()
  @Prop({ type: Object, required: false })
  footerCodeSnippet?: { customScript: string };

  @ApiProperty()
  @Prop({ default: false })
  isActive: boolean;

  @ApiProperty()
  @Prop({
    type: SchemaTypes.ObjectId,
    ref: Project.name,
  })
  projectId: Project;
}

export const FooterSchema = SchemaFactory.createForClass(Footer);
