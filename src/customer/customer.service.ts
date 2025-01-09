import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Customer } from 'src/common/schemas/customer.schema';

@Injectable()
export class CustomerService {
  constructor(
    @InjectModel(Customer.name) private readonly customerModel: Model<Customer>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Customer>> {
    return this.paginationService.paginate(
      this.customerModel,
      page,
      limit,
      filter,
      ['mobile', 'email'], // Specify fields to apply search logic
    );
  }

  findOne(id: number) {
    return `This action returns a #${id} customer`;
  }
}
