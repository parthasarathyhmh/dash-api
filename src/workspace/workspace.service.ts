import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import {
  UpdateResponseDto,
  UpdateWorkspaceDto,
} from './dto/update-workspace.dto';
import { Workspace, WorkspaceDocument } from './schema/workspace.schema';

@Injectable()
export class WorkspaceService {
  constructor(
    @InjectModel(Workspace.name)
    private readonly workspaceModel: Model<WorkspaceDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(createWorkspaceDto: CreateWorkspaceDto): Promise<Workspace> {
    const { code, slug } = createWorkspaceDto;

    // Check if a workspace with the same code or slug already exists
    const existingWorkspace = await this.workspaceModel.findOne({
      $or: [{ code }, { slug }],
    });

    if (existingWorkspace) {
      const duplicatedField =
        existingWorkspace.code === createWorkspaceDto.code ? 'code' : 'slug';
      throw new BadRequestException(`The ${duplicatedField} is already exist.`);
    }

    const workspace = new this.workspaceModel({
      ...createWorkspaceDto,
    });

    return workspace.save();
  }

  async findAll(
    page: number,
    limit: number,
    filter: FilterDto,
  ): Promise<Paginated<Workspace>> {
    return this.paginationService.paginate(
      this.workspaceModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string) {
    const workspace = await this.workspaceModel.findById(id).exec();
    if (!workspace) {
      throw new NotFoundException(`Workspace not found`);
    }
    return workspace;
  }

  async update(
    id: string,
    updateWorkspaceDto: UpdateWorkspaceDto,
  ): Promise<UpdateResponseDto> {
    const { code, slug } = updateWorkspaceDto;

    // Check if code or slug already exists in another workspace (excluding the current one)
    const existingWorkspace = await this.workspaceModel.findOne({
      $or: [{ code }, { slug }],
      _id: { $ne: id },
    });

    if (existingWorkspace) {
      const duplicatedField =
        existingWorkspace.code === updateWorkspaceDto.code ? 'code' : 'slug';
      throw new BadRequestException(`The ${duplicatedField} is already exist.`);
    }

    const workspace = await this.workspaceModel
      .findByIdAndUpdate(id, { ...updateWorkspaceDto }, { new: true })
      .exec();

    if (!workspace) {
      throw new NotFoundException(`Workspace with ${id} not found`);
    }

    return { message: `Workspace updated successfully`, workspace };
  }

  remove(id: number) {
    return `This action removes a #${id} workspace`;
  }
}
