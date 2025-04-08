import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import * as Joi from 'joi';
import configuration from './app.config';
import { AuthModule } from './auth/auth.module';

import { CategoryModule } from './category/category.module';
import { BannersModule } from './cms/banners/banners.module';
import { FooterModule } from './cms/footer/footer.module';
import { PagesModule } from './cms/pages/pages.module';
import { CustomerModule } from './customer/customer.module';
import { DistributorsModule } from './distributors/distributors.module';
import { InventoryModule } from './inventory/inventory.module';
import { MessagequeueModule } from './messagequeue/messagequeue.module';
import { OrdersModule } from './orders/orders.module';
import { PricesModule } from './prices/prices.module';
import { ProductsModule } from './products/products.module';
import { ProjectModule } from './project/project.module';
import { ModulesModule } from './role-permission/modules/modules.module';
import { RolesModule } from './role-permission/roles/roles.module';
import { RoutingModule } from './routing/routing.module';
import { RulesModule } from './rules/rules.module';
import { SystemconfigModule } from './systemconfig/systemconfig.module';
import { TaxesModule } from './taxes/taxes.module';
import { TerritoryModule } from './territory/territory.module';
import { WorkspaceModule } from './workspace/workspace.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      isGlobal: true,
      load: [configuration],
      validationSchema: Joi.compile({
        MONGODB_HOST_URL: Joi.string().required(),
        MONGODB_DATABASE_NAME: Joi.string().required(),
        REDIS_URL: Joi.string().required(),
        PORT: Joi.number().required(),
        //FE_BASE_URL: Joi.string().required(),
      }),
    }),
    //CacheModule.registerAsync(redisOptions),
    MongooseModule.forRoot(
      process.env.MONGODB_HOST_URL + process.env.MONGODB_DATABASE_NAME,
    ),
    AuthModule,

    ModulesModule,

    RolesModule,

    CustomerModule,

    ProductsModule,

    OrdersModule,

    CategoryModule,

    RulesModule,

    PricesModule,

    InventoryModule,

    RoutingModule,

    TaxesModule,

    TerritoryModule,

    PagesModule,

    BannersModule,

    FooterModule,

    MessagequeueModule,

    DistributorsModule,

    WorkspaceModule,

    ProjectModule,

    SystemconfigModule,
  ],
  //exports: [MongooseModule],
})
export class AppModule {}
