import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument, SchemaTypes, Types } from 'mongoose';
import { Project } from 'src/project/schema/project.schema';

export type PageDocument = HydratedDocument<Page>;

@Schema({ timestamps: true, versionKey: false })
export class Page {
  @ApiProperty()
  @Prop({ required: true, unique: false })
  slug: string;

  @ApiProperty()
  @Prop({ required: true })
  name: string;

  @ApiProperty()
  @Prop({ required: true })
  dtCode: string;

  @ApiProperty()
  @Prop({ type: Object, required: false })
  header?: Record<string, any>;

  @ApiProperty()
  @Prop({ type: Object, required: false })
  headerCodeSnippet?: Record<string, any>;

  @ApiProperty()
  @Prop({ type: Object, required: false })
  meta?: Record<string, any>;

  @ApiProperty()
  @Prop({ type: Object, required: false })
  contentBlocks?: Record<string, any>;

  @ApiProperty()
  @Prop({ default: false })
  isActive: boolean;

  @ApiProperty()
  @Prop({ type: Types.ObjectId, ref: 'Footer', required: false })
  footer?: Types.ObjectId;

  @ApiProperty()
  @Prop({ type: Object, required: false })
  footerContent?: Record<string, any>;

  @ApiProperty()
  @Prop({
    type: SchemaTypes.ObjectId,
    ref: Project.name,
  })
  projectId?: Project;
}

export const PageSchema = SchemaFactory.createForClass(Page);
