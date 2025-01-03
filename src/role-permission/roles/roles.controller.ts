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
import Paginator from 'src/common/paginator/paginator';
import PaginatorTransformPipe from 'src/common/paginator/paginator.transform.pipe';
import { ValidationTransformPipe } from 'src/common/pipe/validation.transform.pipe';
import { RolesCreateDto } from './dto/create-role.dto';
import { RolesService } from './roles.service';

@ApiTags('Roles')
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  //@UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  @Post('')
  create(@Body() rolesCreateDto: RolesCreateDto) {
    return this.rolesService.create(rolesCreateDto);
  }

  // @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  @Get()
  findAll(
    @Query(ValidationTransformPipe, PaginatorTransformPipe)
    { page, limit, skip, sortOrder, sortField }: Paginator,
    @Query('roleName') roleName: string,
  ) {
    return this.rolesService.findAll(
      page,
      limit,
      skip,
      sortField,
      sortOrder,
      roleName,
    );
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
