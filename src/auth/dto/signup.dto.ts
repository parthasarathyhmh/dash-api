import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class SignupDto {
  @ApiProperty({
    description: 'Admin email address',
    example: 'admin@example.com',
    type: String,
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Admin password',
    example: 'password123',
    type: String,
  })
  @IsNotEmpty()
  password: string;

  @ApiProperty({
    description: 'Role of the user',
    example: 'admin',
    type: String,
  })
  @IsNotEmpty()
  role: string;

  @ApiProperty({
    description: 'status',
    example: 'true',
    type: Boolean,
  })
  @IsNotEmpty()
  status: boolean;
}

export class SignupResponseDto {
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
