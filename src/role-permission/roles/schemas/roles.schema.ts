import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RolesDocument = HydratedDocument<Role>;

@Schema({
  collection: 'roles',
  versionKey: false,
})
export class Role {
  @Prop({ required: true })
  roleName: string;

  @Prop({
    required: true,
    type: Object,
  })
  permissions: Record<string, string[]>;
}

export const RoleSchema = SchemaFactory.createForClass(Role);
