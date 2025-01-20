import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { RoutingSchema } from 'src/common/schemas/routing.schema';
import { RoutingController } from './routing.controller';
import { RoutingService } from './routing.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Routing', schema: RoutingSchema }]),
  ],
  controllers: [RoutingController],
  providers: [RoutingService, PaginationService],
})
export class RoutingModule {}
