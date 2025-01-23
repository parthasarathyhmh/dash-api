import { Module } from '@nestjs/common';
import { PagesController } from './pages.controller';
import { PagesService } from './pages.service';

@Module({
  providers: [PagesService],
  controllers: [PagesController],
})
export class PagesModule {}
