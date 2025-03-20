import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CONFIG } from 'src/common/config/constants';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { Workspace } from './schema/workspace.schema';
import { WorkspaceService } from './workspace.service';

@ApiTags('Workspace')
@Controller('workspace')
export class WorkspaceController {
  constructor(private readonly workspaceService: WorkspaceService) {}

  @Permissions(`${CONFIG.MODULES.WORKSPACE.id}_${CONFIG.ACTIONS.CREATE}`)
  @Post()
  @ApiOperation({ summary: 'Create a new Workspace' })
  async create(@Body() createWorkspaceDto: CreateWorkspaceDto) {
    return this.workspaceService.create(createWorkspaceDto);
  }

  @Permissions(`${CONFIG.MODULES.WORKSPACE.id}_${CONFIG.ACTIONS.READ}`)
  @Get()
  @ApiOperation({ summary: 'Workspace List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Workspace>> {
    const { page, limit } = query;
    return this.workspaceService.findAll(page, limit, filter);
  }

  @Permissions(`${CONFIG.MODULES.WORKSPACE.id}_${CONFIG.ACTIONS.READ}`)
  @Get(':id')
  @ApiOperation({ summary: 'Workspace Detail' })
  async findOne(@Param('id') id: string) {
    return this.workspaceService.findOne(id);
  }

  //@Permissions(`${CONFIG.MODULES.WORKSPACE.id}_${CONFIG.ACTIONS.UPDATE}`)
  @Patch(':id')
  @ApiOperation({ summary: 'Workspace Edit' })
  async update(
    @Param('id') id: string,
    @Body() updateWorkspaceDto: UpdateWorkspaceDto,
  ) {
    return this.workspaceService.update(id, updateWorkspaceDto);
  }

  @Permissions(`${CONFIG.MODULES.WORKSPACE.id}_${CONFIG.ACTIONS.DELETE}`)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.workspaceService.remove(+id);
  }
}
