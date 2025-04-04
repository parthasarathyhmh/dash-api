import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateTaxDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  taxClassId: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  taxClassName: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  taxRate: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  taxRateCode: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  taxCountryId: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  taxCalculationId: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  customerTaxClassId: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  productTaxClassId: number;
}
