import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Routing } from 'src/common/schemas/routing.schema';

@Injectable()
export class RoutingService {
  constructor(
    @InjectModel(Routing.name) private readonly orderModel: Model<Routing>,
    private readonly paginationService: PaginationService,
  ) {}
  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Routing>> {
    return this.paginationService.paginate(
      this.orderModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string): Promise<Routing> {
    const routing = await this.orderModel.findById(id);
    if (!routing) {
      throw new NotFoundException('routing not found');
    }

    return routing;
  }
}
