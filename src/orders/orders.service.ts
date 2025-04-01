import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Order } from 'src/common/schemas/orders.shema';
import { UpdateOrderDto, UpdateOrderResponse } from './dto/order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<Order>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Order>> {
    return this.paginationService.paginate(
      this.orderModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderModel.findById(id);
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async update(
    id: string,
    updateDto: UpdateOrderDto,
  ): Promise<UpdateOrderResponse> {
    const order = await this.orderModel
      .findByIdAndUpdate(id, { ...updateDto }, { new: true })
      .exec();

    if (!order) {
      throw new NotFoundException(`Order not found`);
    }

    return { message: `Order updated successfully`, order };
  }
}
