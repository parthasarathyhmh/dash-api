import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import {
  Workspace,
  WorkspaceDocument,
} from 'src/workspace/schema/workspace.schema';
import { CreateProjectDto } from './dto/create-project.dto';
import {
  UpdateProjectDto,
  UpdateProjectResponseDto,
} from './dto/update-project.dto';
import { Project, ProjectDocument } from './schema/project.schema';

@Injectable()
export class ProjectService {
  constructor(
    @InjectModel(Workspace.name)
    private readonly workspaceModel: Model<WorkspaceDocument>,
    @InjectModel(Project.name)
    private readonly projectModel: Model<ProjectDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(createProjectDto: CreateProjectDto): Promise<Project> {
    const { workspaceCode, code, slug } = createProjectDto;
    const workspace = await this.workspaceModel
      .findOne({
        code: workspaceCode,
      })
      .exec();

    if (!workspace) throw new NotFoundException(`Workspace not found`);

    // Check if the project code or slug already exists in the workspace
    const existingProject = await this.projectModel.findOne({
      $or: [{ code }, { slug }],
    });

    if (existingProject) {
      const duplicatedField = existingProject.code === code ? 'code' : 'slug';
      throw new BadRequestException(`The ${duplicatedField} is already exist.`);
    }

    const project = new this.projectModel({
      ...createProjectDto,
      workspace: workspace._id,
    });

    return project.save();
  }

  async findAll(page: number, limit: number, filter: FilterDto) {
    return this.paginationService.paginate(
      this.projectModel,
      page,
      limit,
      filter,
      undefined,
      undefined,
      'Project',
    );
  }

  async update(
    id: string,
    updateProjectDto: UpdateProjectDto,
  ): Promise<UpdateProjectResponseDto> {
    const { workspaceCode, code, slug } = updateProjectDto;
    const workspace = await this.workspaceModel
      .findOne({
        code: workspaceCode,
      })
      .exec();

    if (!workspace) throw new NotFoundException(`Workspace not found`);

    const existingProject = await this.projectModel.findOne({
      $or: [{ code }, { slug }],
      _id: { $ne: id },
    });

    if (existingProject) {
      const duplicatedField =
        existingProject.code === updateProjectDto.code ? 'code' : 'slug';
      throw new BadRequestException(`The ${duplicatedField} is already exist.`);
    }

    const project = await this.projectModel
      .findByIdAndUpdate(id, { ...updateProjectDto }, { new: true })
      .exec();

    if (!project) {
      throw new BadRequestException(`Project with ${id} not found`);
    }

    return { message: `Project updated successfully`, project };
  }
}
