import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { PriceSchema } from 'src/common/schemas/prices.schema';
import { PricesController } from './prices.controller';
import { PricesService } from './prices.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Price', schema: PriceSchema }]),
  ],
  controllers: [PricesController],
  providers: [PricesService, PaginationService],
})
export class PricesModule {}
