import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppModule } from 'src/app.module';
import { Project, ProjectSchema } from 'src/project/schema/project.schema';
import {
  Workspace,
  WorkspaceSchema,
} from 'src/workspace/schema/workspace.schema';
import { Admin, AdminSchema } from '../src/auth/schemas/admin.schema';
import {
  Role,
  RoleSchema,
} from '../src/role-permission/roles/schemas/roles.schema';
import { SeederService } from './seeder.service';
@Module({
  imports: [
    AppModule,
    MongooseModule.forFeature([
      { name: Admin.name, schema: AdminSchema },
      { name: Role.name, schema: RoleSchema },
      { name: Workspace.name, schema: WorkspaceSchema },
      { name: Project.name, schema: ProjectSchema },
    ]),
  ],
  providers: [SeederService],
})
export class SeederModule {}
