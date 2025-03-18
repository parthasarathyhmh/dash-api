import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CONFIG } from 'src/common/config/constants';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { FilterDto, PageDto } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectService } from './project.service';

@ApiTags('Project')
@Controller('project')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Permissions(`${CONFIG.MODULES.PROJECT.id}_${CONFIG.ACTIONS.CREATE}`)
  @Post()
  @ApiOperation({ summary: 'Create a new Project' })
  async create(@Body() createProjectDto: CreateProjectDto) {
    return this.projectService.create(createProjectDto);
  }

  @Permissions(`${CONFIG.MODULES.PROJECT.id}_${CONFIG.ACTIONS.READ}`)
  @Get()
  @ApiOperation({ summary: 'Project List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ) {
    const { page, limit } = query;
    return this.projectService.findAll(page, limit, filter);
  }

  @Permissions(`${CONFIG.MODULES.PROJECT.id}_${CONFIG.ACTIONS.UPDATE}`)
  @Patch(':id')
  @ApiOperation({ summary: 'Edit Project' })
  async update(
    @Param('id') id: string,
    @Body() updateProjectDto: UpdateProjectDto,
  ) {
    return this.projectService.update(id, updateProjectDto);
  }
}
