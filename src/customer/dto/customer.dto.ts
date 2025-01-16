import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class CustomerAddressDetailsDto {
  @ApiProperty()
  @Expose()
  customerNumber: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  businessName: string;

  @ApiProperty()
  @Expose()
  street: string;

  @ApiProperty()
  @Expose()
  city: string;

  @ApiProperty()
  @Expose()
  country: string;

  @ApiProperty()
  @Expose()
  defaultAddress: boolean;
}
export class CustomerDto {
  @ApiProperty()
  @Expose()
  _id: string;

  @ApiProperty()
  @Expose()
  customerId: number;

  @ApiProperty()
  @Expose()
  prefix: string;

  @ApiProperty()
  @Expose()
  firstName: string;

  @ApiProperty()
  @Expose()
  middleName: string;

  @ApiProperty()
  @Expose()
  lastName: string;

  @ApiProperty({ required: true, uniqueItems: true })
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  mobile: string;

  @ApiProperty()
  @Expose()
  countryCode: string;

  @ApiProperty()
  @Expose()
  dtCode: string;

  @ApiProperty()
  @Expose()
  consentAge: boolean;

  @ApiProperty()
  @Expose()
  consentPrivacy: boolean;

  @ApiProperty()
  @Expose()
  consentMobileCommunication: boolean;

  @ApiProperty()
  @Expose()
  consentEmailCommunication: boolean;

  @ApiProperty()
  @Expose()
  @Type(() => CustomerAddressDetailsDto)
  customerAddressDefault: CustomerAddressDetailsDto;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;

  @ApiProperty()
  @Expose()
  isActive: boolean;

  @ApiProperty()
  @Expose()
  defaultBilling: number;

  @ApiProperty()
  @Expose()
  defaultShipping: number;
}
