import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { RolesModule } from 'src/role-permission/roles/roles.module';
import { FooterController } from './footer.controller';
import { FooterService } from './footer.service';
import { FooterSchema } from './schema/footer.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Footer', schema: FooterSchema }]),
    RolesModule,
  ],
  providers: [FooterService, PaginationService],
  controllers: [FooterController],
})
export class FooterModule {}
