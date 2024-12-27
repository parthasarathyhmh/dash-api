import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ForgetPasswordDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({
    message: 'Email is required',
  })
  email: string;
}

export class ResetPasswordDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({
    message: 'Token required',
  })
  token: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty({
    message: 'Password required',
  })
  password: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty({
    message: 'Confirm password required',
  })
  confirmPassword: string;
}
