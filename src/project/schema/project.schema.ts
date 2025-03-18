import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { Workspace } from 'src/workspace/schema/workspace.schema';

export type ProjectDocument = HydratedDocument<Project>;
@Schema({ timestamps: true, versionKey: false })
export class Project {
  @ApiProperty()
  @Prop({ required: true })
  name: string;

  @ApiProperty()
  @Prop({ required: false })
  description: string;

  @ApiProperty()
  @Prop({ required: true })
  code: string;

  @ApiProperty()
  @Prop({ required: false })
  slug: string;

  @ApiProperty()
  @Prop({ type: Object, required: true })
  locale: Record<string, any>;

  @ApiProperty()
  @Prop({ required: true })
  defaultLocale: string;

  @ApiProperty()
  @Prop({ default: false })
  isActive: boolean;

  @ApiProperty()
  @Prop({
    type: SchemaTypes.ObjectId,
    ref: Workspace.name,
  })
  workspace?: Workspace;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
