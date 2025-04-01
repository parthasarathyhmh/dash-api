import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { ProductSchema } from 'src/common/schemas/product.schema';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Product', schema: ProductSchema }]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService, PaginationService, AzureStorageService],
})
export class ProductsModule {}
