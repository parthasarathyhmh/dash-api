import { Module } from '@nestjs/common';
import { MessagequeueService } from './messagequeue.service';
import { MessagequeueController } from './messagequeue.controller';

@Module({
  controllers: [MessagequeueController],
  providers: [MessagequeueService],
})
export class MessagequeueModule {}
