import { PartialType } from '@nestjs/swagger';
import { Workspace } from '../schema/workspace.schema';
import { CreateWorkspaceDto } from './create-workspace.dto';

export class UpdateWorkspaceDto extends PartialType(CreateWorkspaceDto) {}

export class UpdateResponseDto {
  message: string;
  workspace: Workspace;
}
