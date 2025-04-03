import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { RolesModule } from 'src/role-permission/roles/roles.module';
import { Page, PageSchema } from '../pages/schema/page.schema';
import { FooterController } from './footer.controller';
import { FooterService } from './footer.service';
import { Footer, FooterSchema } from './schema/footer.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Footer.name, schema: FooterSchema },
      { name: Page.name, schema: PageSchema },
    ]),
    RolesModule,
  ],
  providers: [FooterService, PaginationService],
  controllers: [FooterController],
})
export class FooterModule {}
