import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Systemconfig, SystemconfigSchema } from './schema/systemconfig.schema';
import { SystemconfigController } from './systemconfig.controller';
import { SystemconfigService } from './systemconfig.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Systemconfig.name,
        schema: SystemconfigSchema,
      },
    ]),
  ],
  controllers: [SystemconfigController],
  providers: [SystemconfigService],
  exports: [SystemconfigService],
})
export class SystemconfigModule {}
