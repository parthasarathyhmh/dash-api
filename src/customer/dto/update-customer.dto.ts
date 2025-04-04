import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { Customer } from 'src/common/schemas/customer.schema';
import { CustomerDto } from './customer.dto';

export class UpdateCustomerDto extends PartialType(
  OmitType(CustomerDto, ['customerId'] as const),
) {}

export class UpdateCustomerResponse {
  @ApiProperty()
  message: string;

  @ApiProperty()
  customer: Customer;
}
