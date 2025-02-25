import { PaginationService } from '@/common/paginator/paginator.service';
import { DistributorSchema } from '@/common/schemas/distributor.schema';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DistributorsController } from './distributors.controller';
import { DistributorsService } from './distributors.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Distributor', schema: DistributorSchema },
    ]),
  ],
  controllers: [DistributorsController],
  providers: [DistributorsService, PaginationService],
})
export class DistributorsModule {}
