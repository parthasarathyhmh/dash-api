import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class CustomerAddressDetailsDto {
  @ApiProperty({ required: false })
  @Expose()
  customerNumber?: string;

  @ApiProperty({ required: true })
  @Expose()
  email: string;

  @ApiProperty({ required: true })
  @Expose()
  businessName: string;

  @ApiProperty({ required: true })
  @Expose()
  street: string;

  @ApiProperty({ required: false })
  @Expose()
  city?: string;

  @ApiProperty({ required: false })
  @Expose()
  country?: string;

  @ApiProperty({ required: true })
  @Expose()
  defaultAddress: boolean;
}
export class CustomerDto {
  @ApiProperty({ required: true })
  @Expose()
  customerId: number;

  @ApiProperty({ required: false })
  @Expose()
  prefix?: string;

  @ApiProperty({ required: true })
  @Expose()
  firstName: string;

  @ApiProperty({ required: false })
  @Expose()
  middleName?: string;

  @ApiProperty({ required: true })
  @Expose()
  lastName: string;

  @ApiProperty({ required: true, uniqueItems: true })
  @Expose()
  email: string;

  @ApiProperty({ required: true })
  @Expose()
  mobile: string;

  @ApiProperty({ required: true })
  @Expose()
  countryCode: string;

  @ApiProperty({ required: false })
  @Expose()
  dtCode?: string;

  @ApiProperty({ required: true })
  @Expose()
  consentAge: boolean;

  @ApiProperty({ required: true })
  @Expose()
  consentPrivacy: boolean;

  @ApiProperty({ required: false })
  @Expose()
  consentMobileCommunication?: boolean;

  @ApiProperty({ required: false })
  @Expose()
  consentEmailCommunication?: boolean;

  @ApiProperty({ required: true })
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

  @ApiProperty({ required: false })
  @Expose()
  defaultBilling?: number;

  @ApiProperty({ required: false })
  @Expose()
  defaultShipping?: number;
}
