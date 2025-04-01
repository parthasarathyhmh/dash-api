import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsNumber, IsString, ValidateNested } from 'class-validator';

export class CustomerAddressDetailsDto {
  @ApiProperty()
  @IsString()
  @Expose()
  street: string;

  @ApiProperty()
  @IsString()
  @Expose()
  city: string;

  @ApiProperty()
  @IsString()
  @Expose()
  postcode: string;

  @ApiProperty()
  @IsString()
  @Expose()
  countryId: string;

  @ApiProperty()
  @IsString()
  @Expose()
  company: string;

  @ApiProperty()
  @IsString()
  @Expose()
  telephone: string;
}
export class CustomerDto {
  @ApiProperty()
  @IsNumber()
  @Expose()
  customerId: number;

  @ApiProperty()
  @IsString()
  @Expose()
  prefix: string;

  @ApiProperty()
  @IsString()
  @Expose()
  firstName: string;

  @ApiProperty()
  @IsString()
  @Expose()
  middleName: string;

  @ApiProperty()
  @IsString()
  @Expose()
  lastName: string;

  @ApiProperty()
  @IsString()
  @Expose()
  email: string;

  @ApiProperty()
  @IsString()
  @Expose()
  mobile: string;

  @ApiProperty()
  @IsNumber()
  @Expose()
  countryCode: number;

  @ApiProperty()
  @IsString()
  @Expose()
  dtCode: string;

  @ApiProperty()
  @IsNumber()
  @Expose()
  consentAge: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  consentPrivacy: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  consentMobileCommunication: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  consentEmailCommunication: number;

  @ApiProperty()
  @ValidateNested()
  @Type(() => CustomerAddressDetailsDto)
  @Expose()
  customerAddressDefault: CustomerAddressDetailsDto;

  @ApiProperty()
  @IsNumber()
  @Expose()
  failuresNum: number;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;

  @ApiProperty()
  @IsNumber()
  @Expose()
  isActive: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  defaultBilling: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  defaultShipping: number;

  @ApiProperty()
  @IsString()
  @Expose()
  businessName: string;

  @ApiProperty()
  @IsString()
  @Expose()
  createdIn: string;

  @ApiProperty()
  @IsString()
  @Expose()
  taxVat: string;

  @ApiProperty()
  @IsString()
  @Expose()
  retailerCode: string;

  @ApiProperty()
  @IsNumber()
  @Expose()
  minimumOrderQty: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  consentPostCommunication: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  dtCommunicationEmails: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  dtCommunicationPost: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  communicationEmails: number;

  @ApiProperty()
  @IsNumber()
  @Expose()
  communicationPostal: number;
}
