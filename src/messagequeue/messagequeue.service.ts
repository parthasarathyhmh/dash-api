import { Injectable } from '@nestjs/common';
import { CreateMessagequeueDto } from './dto/create-messagequeue.dto';

@Injectable()
export class MessagequeueService {
  create(createMessagequeueDto: CreateMessagequeueDto) {
    return 'This action adds a new messagequeue';
  }

  findAll() {
    return `This action returns all messagequeue`;
  }

  findOne(id: number) {
    return `This action returns a #${id} messagequeue`;
  }

  update(id: number) {
    return `This action updates a #${id} messagequeue`;
  }

  remove(id: number) {
    return `This action removes a #${id} messagequeue`;
  }
}
