import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class SignupDto {
  @ApiProperty({
    description: 'Name',
    example: 'Jhon',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Email',
    example: 'admin@example.com',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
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
    example: ['admin'],
    type: String,
  })
  @IsNotEmpty()
  roles: string[];

  @ApiProperty({
    description: 'status',
    example: 'true',
    type: Boolean,
  })
  @IsNotEmpty()
  isActive: boolean;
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
