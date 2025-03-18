import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { RolesModule } from 'src/role-permission/roles/roles.module';
import {
  Workspace,
  WorkspaceSchema,
} from 'src/workspace/schema/workspace.schema';
import { ProjectController } from './project.controller';
import { ProjectService } from './project.service';
import { Project, ProjectSchema } from './schema/project.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Workspace.name, schema: WorkspaceSchema },
      { name: Project.name, schema: ProjectSchema },
    ]),
    RolesModule,
  ],
  controllers: [ProjectController],
  providers: [ProjectService, PaginationService],
})
export class ProjectModule {}
