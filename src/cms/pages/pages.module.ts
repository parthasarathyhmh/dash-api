import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { FooterSchema } from '../footer/schema/footer.schema';
import { PageController } from './pages.controller';
import { PageService } from './pages.service';
import { PageSchema } from './schema/page.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Page', schema: PageSchema },
      { name: 'Footer', schema: FooterSchema },
    ]),
  ],
  providers: [PageService, PaginationService],
  controllers: [PageController],
})
export class PagesModule {}
