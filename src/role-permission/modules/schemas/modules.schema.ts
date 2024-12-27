import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Module } from '../dto/create-modules.dto';
export type ModulesDocument = HydratedDocument<Modules>;

@Schema()
export class Modules {
  @Prop({ required: true })
  id: number;

  @Prop({ unique: true, required: true, type: String, enum: Module })
  moduleName: Module;
}

export const ModulesSchema = SchemaFactory.createForClass(Modules);
