import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Tax } from 'src/common/schemas/tax.schema';
import { CreateTaxDto } from './create-tax.dto';

export class UpdateTaxDto extends PartialType(CreateTaxDto) {}

export class UpdateTaxResponseDto {
  @ApiProperty()
  message: string;

  @ApiProperty()
  tax: Tax;
}
