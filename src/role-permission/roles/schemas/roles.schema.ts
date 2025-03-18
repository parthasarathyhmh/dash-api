import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { Project } from 'src/project/schema/project.schema';

export type RolesDocument = HydratedDocument<Role>;

@Schema({
  collection: 'roles',
  versionKey: false,
})
export class Role {
  @ApiProperty()
  @Prop({ required: true })
  roleName: string;

  @ApiProperty()
  @Prop({
    required: true,
    type: Object,
  })
  permissions: Record<string, string[]>;

  @ApiProperty()
  @Prop({
    type: [SchemaTypes.ObjectId],
    ref: Project.name,
  })
  projects?: Project[];
}

export const RoleSchema = SchemaFactory.createForClass(Role);
