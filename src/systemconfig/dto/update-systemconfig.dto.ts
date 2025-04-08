import { PartialType } from '@nestjs/swagger';
import { CreateSystemconfigDto } from './create-systemconfig.dto';

export class UpdateSystemconfigDto extends PartialType(CreateSystemconfigDto) {}
