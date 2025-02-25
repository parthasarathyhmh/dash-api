import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateMessagequeueDto } from './dto/create-messagequeue.dto';
import { MessagequeueService } from './messagequeue.service';

@Controller('messagequeue')
export class MessagequeueController {
  constructor(private readonly messagequeueService: MessagequeueService) {}

  @Post()
  create(@Body() createMessagequeueDto: CreateMessagequeueDto) {
    return this.messagequeueService.create(createMessagequeueDto);
  }

  @Get()
  findAll() {
    return this.messagequeueService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.messagequeueService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string) {
    return this.messagequeueService.update(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.messagequeueService.remove(+id);
  }
}
