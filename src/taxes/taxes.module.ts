import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { TaxSchema } from 'src/common/schemas/tax.schema';
import { TaxgroupsSchema } from 'src/common/schemas/taxgroups.schema';
import { TaxesController } from './taxes.controller';
import { TaxesService } from './taxes.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Tax', schema: TaxSchema },
      { name: 'Taxgroups', schema: TaxgroupsSchema },
    ]),
  ],
  controllers: [TaxesController],
  providers: [TaxesService, PaginationService],
})
export class TaxesModule {}
