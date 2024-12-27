import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    description: 'User email',
    example: 'admin@gmail.com',
    type: String,
  })
  @IsNotEmpty({
    message: 'Email is required',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User Password',
    example: 'Admin@1234',
    type: String,
  })
  @IsNotEmpty({
    message: 'Password required',
  })
  password: string;

  @ApiProperty({
    description: 'reCaptchaToken',
    example: 'aoidofhun&^%7GWU4876WENWOO28734',
    type: String,
  })
  @IsNotEmpty({
    message: 'recaptchaToken required',
  })
  recaptchaToken: string;
}

export class LoginResponseDto {
  @ApiProperty({
    description: 'Token',
    example: 'gtyut668768678th797945fgfghgh',
    type: String,
  })
  token: string;

  @ApiProperty({
    description: 'User Id',
    example: '4784373',
    type: String,
  })
  id: string;
}
