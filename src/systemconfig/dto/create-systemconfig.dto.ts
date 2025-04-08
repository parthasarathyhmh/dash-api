import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateSystemconfigDto {
  @ApiProperty()
  @IsString()
  field: string;

  @ApiProperty()
  @IsString()
  value?: string;
}
