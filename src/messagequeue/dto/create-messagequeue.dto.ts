import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateMessagequeueDto {
  @ApiProperty()
  @IsString()
  subject: string;

  @ApiProperty()
  @IsString()
  message: string;

  @ApiProperty()
  @IsString()
  senderName: string;

  @ApiProperty()
  @IsString()
  senderEmail: string;

  @ApiProperty()
  @IsArray({ each: true })
  @IsString()
  recipientEmail: string[];

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isProcessed?: boolean;
}
