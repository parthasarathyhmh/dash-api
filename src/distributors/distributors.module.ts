import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { DistributorSchema } from 'src/common/schemas/distributor.schema';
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
