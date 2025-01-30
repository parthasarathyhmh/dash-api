import { PartialType } from '@nestjs/swagger';
import { Footer } from '../schema/footer.schema';
import { CreateFooterDto } from './create-footer.dto';

export class UpdateFooterDto extends PartialType(CreateFooterDto) {}

export class UpdateFooterResponseDto {
  message: string;
  updatedFooter: Footer;
}
