import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ModulesService } from './modules.service';

@ApiTags('Modules')
@Controller('/modules')
export class ModulesController {
  constructor(private readonly modulesService: ModulesService) {}

  @Get()
  async getModulesAndActions() {
    return this.modulesService.getModulesAndActions();
  }
}
