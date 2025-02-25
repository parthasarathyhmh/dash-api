import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Admin, AdminSchema } from '../src/auth/schemas/admin.schema';
import {
  Role,
  RoleSchema,
} from '../src/role-permission/roles/schemas/roles.schema';
import { SeederService } from './seeder.service';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:7017/sync-db'),
    MongooseModule.forFeature([
      { name: Admin.name, schema: AdminSchema },
      { name: Role.name, schema: RoleSchema },
    ]),
  ],
  providers: [SeederService],
})
export class SeederModule {}
