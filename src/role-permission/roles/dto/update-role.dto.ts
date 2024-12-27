import { PartialType } from '@nestjs/mapped-types';
import { RolesCreateDto } from './create-role.dto';

export class UpdateRoleDto extends PartialType(RolesCreateDto) {}
