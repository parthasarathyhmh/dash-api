import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { Role } from 'src/role-permission/roles/schemas/roles.schema';

export type AdminDocument = HydratedDocument<Admin>;

@Schema()
export class Admin {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  password: string;

  @Prop({
    type: SchemaTypes.ObjectId,
    ref: Role.name,
  })
  role?: Role;

  @Prop({ required: false })
  passwordUpdatedAt: number; // timestamp in milliseconds

  @Prop({ required: false })
  passwordResetSent?: boolean;

  @Prop({ required: false })
  passwordResetHash?: string;

  @Prop({ default: true })
  status: boolean;
}

export const AdminSchema = SchemaFactory.createForClass(Admin);
