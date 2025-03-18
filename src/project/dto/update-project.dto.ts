import { PartialType } from '@nestjs/swagger';
import { Project } from '../schema/project.schema';
import { CreateProjectDto } from './create-project.dto';

export class UpdateProjectDto extends PartialType(CreateProjectDto) {}

export class UpdateProjectResponseDto {
  message: string;
  project: Project;
}
