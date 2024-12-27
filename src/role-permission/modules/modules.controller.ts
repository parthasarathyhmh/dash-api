import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateModulesDto } from './dto/create-modules.dto';
import { ModulesService } from './modules.service';

@ApiTags('Modules')
@Controller('/modules')
export class ModulesController {
  constructor(
    // private ModulesService: ModulesService,
    private readonly modulesService: ModulesService,
  ) {}

  // @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  @Post('/create')
  create(@Body() createModulesDto: CreateModulesDto) {
    return this.modulesService.create(createModulesDto);
  }

  // @UseGuards(AuthGuard)
  // @HttpCode(HttpStatus.OK)
  // @Get()
  // get(
  //   @Query(ValidationTransformPipe, PaginatorTransformPipe)
  //   { page, limit, skip, sortOrder, sortField }: Paginator,
  //   @Query('moduleName') moduleName: string,
  // ) {
  //   return this.modulesService.findAll(
  //     page,
  //     limit,
  //     skip,
  //     sortField,
  //     sortOrder,
  //     moduleName,
  //   );
  // }

  // // @UseGuards(AuthGuard)
  // @HttpCode(HttpStatus.OK)
  // @Delete(':id')
  // delete(@Param('id') id: string) {
  //   return this.modulesService.delete(id);
  // }
}
