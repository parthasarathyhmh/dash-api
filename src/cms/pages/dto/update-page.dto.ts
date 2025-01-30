import { PartialType } from '@nestjs/swagger';
import { Page } from '../schema/page.schema';
import { CreatePageDto } from './create-page.dto';

export class UpdatePageDto extends PartialType(CreatePageDto) {}

export class UpdatePageResponseDto {
  message: string;
  updatedPage: Page;
}
