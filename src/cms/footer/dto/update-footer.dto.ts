import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty } from 'class-validator';
import { Footer } from '../schema/footer.schema';
import { CreateFooterDto } from './create-footer.dto';

export class UpdateFooterDto extends PartialType(
  OmitType(CreateFooterDto, ['projectId'] as const),
) {
  @ApiProperty({ example: '65fdc9a4c5e4a33b4c2f9876' })
  @IsMongoId()
  @IsNotEmpty()
  projectId: string;
}

export class UpdateFooterResponseDto {
  message: string;
  updatedFooter: Footer;
}
