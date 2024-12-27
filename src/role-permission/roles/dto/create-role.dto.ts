import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import {
  Actions,
  Module,
} from 'src/role-permission/modules/dto/create-modules.dto';

export class RolesCreateDto {
  @IsString()
  @IsNotEmpty()
  readonly roleName: string;

  @ValidateNested({ each: true })
  @Type(() => ModulePermissions)
  @IsNotEmpty()
  readonly permissions: ModulePermissions[];
}

export class ModulePermissions {
  @IsEnum(Module)
  @IsNotEmpty()
  readonly moduleName: Module;

  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Actions, { each: true })
  @IsNotEmpty()
  readonly actions: Actions[];
}
