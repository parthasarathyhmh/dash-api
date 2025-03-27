import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CatalogruleSchema } from 'src/common/schemas/catalog-rule.schema';
import { SalesruleSchema } from 'src/common/schemas/sales-rule.schema';
import { CatalogController } from './controllers/catalog-rule.controller';
import { SalesruleController } from './controllers/sales-rule.controller';
import { CatalogService } from './services/catalog-rule.service';
import { SalesruleService } from './services/sales-rule.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Catalogrule', schema: CatalogruleSchema },
      { name: 'Salesrule', schema: SalesruleSchema },
    ]),
  ],
  controllers: [CatalogController, SalesruleController],
  providers: [
    CatalogService,
    SalesruleService,
    PaginationService,
    AzureStorageService,
  ],
})
export class RulesModule {}
