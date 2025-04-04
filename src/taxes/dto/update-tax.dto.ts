import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { Tax } from 'src/common/schemas/tax.schema';
import { CreateTaxDto } from './create-tax.dto';

export class UpdateTaxDto extends PartialType(
  OmitType(CreateTaxDto, ['taxClassId'] as const),
) {}

export class UpdateTaxResponseDto {
  @ApiProperty()
  message: string;

  @ApiProperty()
  tax: Tax;
}
