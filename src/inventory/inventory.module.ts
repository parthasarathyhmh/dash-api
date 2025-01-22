import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import {
  ExpressInventorySchema,
  NormalInventorySchema,
} from 'src/common/schemas/inventory.schema';
import { ProductSchema } from 'src/common/schemas/product.schema';
import { ExpressInventoryController } from './controllers.ts/express-inventory.controller';
import { NormalInventoryController } from './controllers.ts/normal-inventory.controller';
import { ExpressInventoryService } from './services/express-inventory.service';
import { NormalInventoryService } from './services/normal-inventory.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'NormalInventory', schema: NormalInventorySchema },
      { name: 'ExpressInventory', schema: ExpressInventorySchema },
      { name: 'Product', schema: ProductSchema },
    ]),
  ],
  controllers: [NormalInventoryController, ExpressInventoryController],
  providers: [
    NormalInventoryService,
    ExpressInventoryService,
    PaginationService,
  ],
})
export class InventoryModule {}
