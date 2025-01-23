import { Module } from '@nestjs/common';
import { FooterController } from './footer.controller';
import { FooterService } from './footer.service';

@Module({
  providers: [FooterService],
  controllers: [FooterController],
})
export class FooterModule {}
