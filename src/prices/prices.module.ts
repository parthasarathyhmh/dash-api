import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { PricegroupsSchema } from 'src/common/schemas/price-group.schema';
import { PriceSchema } from 'src/common/schemas/prices.schema';
import { ProductSchema } from 'src/common/schemas/product.schema';
import { PricesController } from './prices.controller';
import { PricesService } from './prices.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Price', schema: PriceSchema },
      { name: 'Pricegroups', schema: PricegroupsSchema },
      { name: 'Product', schema: ProductSchema },
    ]),
  ],
  controllers: [PricesController],
  providers: [PricesService, PaginationService],
})
export class PricesModule {}
