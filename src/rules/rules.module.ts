import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CatalogruleSchema } from 'src/common/schemas/catalog-rules.schema';
import { CatalogController } from './controllers/catalog-rules.controller';
import { CatalogService } from './services/catalog-rules.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Catalogrule', schema: CatalogruleSchema },
    ]),
  ],
  controllers: [CatalogController],
  providers: [CatalogService, PaginationService],
})
export class RulesModule {}
