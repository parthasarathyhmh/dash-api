import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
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
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Workspace>> {
    return this.paginationService.paginate(
      this.workspaceModel,
      page,
      limit,
      filter,
    );
  }

  findOne(id: number) {
    return `This action returns a #${id} workspace`;
  }

  update(id: number, updateWorkspaceDto: UpdateWorkspaceDto) {
    return `This action updates a #${id} workspace`;
  }

  remove(id: number) {
    return `This action removes a #${id} workspace`;
  }
}
