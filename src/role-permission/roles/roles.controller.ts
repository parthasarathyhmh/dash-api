import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { RolesCreateDto } from './dto/create-role.dto';
import { RolesService } from './roles.service';
import { Role } from './schemas/roles.schema';

@ApiTags('Roles')
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @HttpCode(HttpStatus.OK)
  @Post('')
  create(@Body() rolesCreateDto: RolesCreateDto): Promise<Role> {
    return this.rolesService.create(rolesCreateDto);
  }

  @HttpCode(HttpStatus.OK)
  @Get()
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ) {
    const { page, limit } = query;
    return this.rolesService.findAll(page, limit, filter);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() request: RolesCreateDto) {
    return this.rolesService.update(id, request);
  }

  // // @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.rolesService.delete(id);
  }
}
