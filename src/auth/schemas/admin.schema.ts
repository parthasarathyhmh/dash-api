import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { Role } from 'src/role-permission/roles/schemas/roles.schema';

export type AdminDocument = HydratedDocument<Admin>;

@Schema({ versionKey: false })
export class Admin {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  password: string;

  @Prop({
    type: [SchemaTypes.ObjectId],
    ref: Role.name,
  })
  roles?: Role[];

  @Prop({ required: false })
  passwordUpdatedAt: Date;

  @Prop({ required: false, default: false })
  passwordResetSent?: boolean;

  @Prop({ required: false })
  passwordResetHash?: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const AdminSchema = SchemaFactory.createForClass(Admin);
