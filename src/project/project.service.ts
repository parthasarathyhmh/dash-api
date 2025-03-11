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
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectModel(Workspace.name)
    private readonly workspaceModel: Model<WorkspaceDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(createProjectDto: CreateProjectDto): Promise<Workspace> {
    const { workspaceCode, code, slug } = createProjectDto;
    const workspace = await this.workspaceModel
      .findOne({
        code: workspaceCode,
      })
      .exec();

    if (!workspace) throw new NotFoundException(`Workspace not found`);

    // Check if the project code or slug already exists in the workspace
    const existingProject = workspace.projects.find(
      (project) => project.code === code || project.slug === slug,
    );

    if (existingProject) {
      const duplicatedField = existingProject.code === code ? 'code' : 'slug';
      throw new BadRequestException(`The ${duplicatedField} is already exist.`);
    }

    // Create a new project object
    const newProject = {
      name: createProjectDto.name,
      description: createProjectDto.description,
      code: createProjectDto.code,
      slug: createProjectDto.slug,
      locale: createProjectDto.locale,
      defaultLocale: createProjectDto.defaultLocale,
      isActive: createProjectDto.isActive,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Add the new project to the workspace's projects array
    workspace.projects.push(newProject);

    await workspace.save();

    return workspace;
  }

  async findAll(page = 1, limit = 15, filter: FilterDto) {
    const workspaces = await this.paginationService.paginate(
      this.workspaceModel,
      undefined,
      undefined,
      filter,
    );

    const workspaceItems = workspaces.items;

    // Flatten all projects from all workspaces
    const allProjects = workspaceItems.flatMap((workspace) =>
      workspace.projects.map((project) => ({
        ...JSON.parse(JSON.stringify(project)), // Convert subdocument to plain object
        workspaceCode: workspace.code, // Add workspaceCode dynamically
        workspaceName: workspace.name,
      })),
    );

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const paginatedProjects = allProjects.slice(startIndex, startIndex + limit);

    const paginationMeta = this.paginationService.pageData(
      page,
      limit,
      allProjects.length,
    );

    return {
      items: paginatedProjects,
      pages: paginationMeta,
    };
  }

  findOne(id: number) {
    return `This action returns a #${id} project`;
  }

  update(id: number, updateProjectDto: UpdateProjectDto) {
    return `This action updates a #${id} project`;
  }

  remove(id: number) {
    return `This action removes a #${id} project`;
  }
}
