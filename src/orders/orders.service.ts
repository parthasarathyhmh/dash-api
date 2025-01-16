import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { plainToInstance } from 'class-transformer';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Order } from 'src/common/schemas/orders.shema';
import { OrderDto } from './dto/order.dto';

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
  ): Promise<Paginated<OrderDto>> {
    const paginatedResult = await this.paginationService.paginate(
      this.orderModel,
      page,
      limit,
      filter,
    );

    // Automatically transform items to match OrderDto structure
    const transformedItems = plainToInstance(OrderDto, paginatedResult.items, {
      excludeExtraneousValues: true, // Ensures only @Expose fields are included
    });

    return {
      items: transformedItems,
      pages: paginatedResult.pages,
    };
  }

  async findOne(id: string): Promise<OrderDto> {
    const product = await this.orderModel.findById(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    const transformedItems = plainToInstance(OrderDto, product, {
      excludeExtraneousValues: true, // Ensures only @Expose fields are included
    });
    return transformedItems;
  }
}
