import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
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
  // @HttpCode(HttpStatus.OK)
  // @Get()
  // get(
  //   @Query(ValidationTransformPipe, PaginatorTransformPipe)
  //   { page, limit, skip, sortOrder, sortField }: Paginator,
  //   @Query('roleName') roleName: string,
  // ) {
  //   return this.rolesService.findAll(
  //     page,
  //     limit,
  //     skip,
  //     sortField,
  //     sortOrder,
  //     roleName,
  //   );
  // }

  // @Put(':id')
  // update(@Param('id') id: string, @Body() request: RolesCreateDto) {
  //   return this.rolesService.update(id, request);
  // }

  // // @UseGuards(AuthGuard)
  // @HttpCode(HttpStatus.OK)
  // @Delete(':id')
  // delete(@Param('id') id: string) {
  //   return this.rolesService.delete(id);
  // }
}
