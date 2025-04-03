import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Product, ProductSchema } from 'src/common/schemas/product.schema';
import { Tax, TaxSchema } from 'src/common/schemas/tax.schema';
import { TaxesController } from './taxes.controller';
import { TaxesService } from './taxes.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Tax.name, schema: TaxSchema },
      { name: Product.name, schema: ProductSchema },
    ]),
  ],
  controllers: [TaxesController],
  providers: [TaxesService, PaginationService],
})
export class TaxesModule {}
