import { Body, Controller, Post } from '@nestjs/common';
import { CreateSystemconfigDto } from './dto/create-systemconfig.dto';
import { Systemconfig } from './schema/systemconfig.schema';
import { SystemconfigService } from './systemconfig.service';

@Controller('systemconfig')
export class SystemconfigController {
  constructor(private readonly systemconfigService: SystemconfigService) {}

  @Post('saveConfig')
  create(
    @Body('fields') createDateDto: CreateSystemconfigDto[],
  ): Promise<Systemconfig[]> {
    return this.systemconfigService.saveConfigValue(createDateDto);
  }

  @Post('getConfigData')
  getConfigData(@Body('fields') createDateDto: []): Promise<Systemconfig[]> {
    return this.systemconfigService.getConfigValues(createDateDto);
  }
}
