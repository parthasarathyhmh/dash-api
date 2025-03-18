import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import {
  Actions,
  Module,
} from 'src/role-permission/modules/dto/create-modules.dto';

export class RolesCreateDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly roleName: string;

  @ApiProperty()
  @ValidateNested({ each: true })
  @Type(() => ModulePermissions)
  @IsNotEmpty()
  readonly permissions: ModulePermissions[];

  @ApiProperty({ type: [String], description: 'List of Project IDs' })
  @IsArray()
  @IsNotEmpty()
  @IsMongoId({ each: true })
  readonly projects: string[];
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
