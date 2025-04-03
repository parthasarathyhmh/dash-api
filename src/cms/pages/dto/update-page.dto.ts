import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty } from 'class-validator';
import { Page } from '../schema/page.schema';
import { CreatePageDto } from './create-page.dto';

export class UpdatePageDto extends PartialType(
  OmitType(CreatePageDto, ['projectId'] as const),
) {
  @ApiProperty({ example: '65fdc9a4c5e4a33b4c2f9876' })
  @IsMongoId()
  @IsNotEmpty()
  projectId: string;
}

export class UpdatePageResponseDto {
  message: string;
  updatedPage: Page;
}
