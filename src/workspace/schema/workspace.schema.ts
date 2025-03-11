import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument } from 'mongoose';

export type WorkspaceDocument = HydratedDocument<Workspace>;

@Schema()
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

  @ApiProperty({ default: Date.now })
  @Prop({ type: Date, default: Date.now })
  createdAt: Date;

  @ApiProperty({ default: Date.now })
  @Prop({ type: Date, default: Date.now })
  updatedAt: Date;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);

@Schema({ timestamps: true, versionKey: false })
export class Workspace {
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
  @Prop({ required: false })
  sapLandscape: string;

  @ApiProperty()
  @Prop({ required: false })
  isdCode: string;

  @ApiProperty()
  @Prop({ required: false })
  currency: string;

  @ApiProperty()
  @Prop({ required: false })
  sponser: string;

  @ApiProperty()
  @Prop({ default: false })
  isActive: boolean;

  @ApiProperty({ type: [Project] })
  @Prop({ type: [ProjectSchema], default: [], required: false })
  projects: Project[];
}

export const WorkspaceSchema = SchemaFactory.createForClass(Workspace);
