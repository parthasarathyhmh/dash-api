import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import {
  Workspace,
  WorkspaceSchema,
} from 'src/workspace/schema/workspace.schema';
import { ProjectController } from './project.controller';
import { ProjectService } from './project.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Workspace.name, schema: WorkspaceSchema },
    ]),
  ],
  controllers: [ProjectController],
  providers: [ProjectService, PaginationService],
})
export class ProjectModule {}
