import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { NormalInventorySchema } from 'src/common/schemas/inventory.schema';
import { ProductSchema } from 'src/common/schemas/product.schema';
import { InventoryController } from './inventory.controller';
import { InventoryService } from './inventory.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'NormalInventory', schema: NormalInventorySchema },
      { name: 'Product', schema: ProductSchema },
    ]),
  ],
  controllers: [InventoryController],
  providers: [InventoryService, PaginationService],
})
export class InventoryModule {}
