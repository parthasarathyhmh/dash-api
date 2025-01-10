import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { plainToInstance } from 'class-transformer';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Customer } from 'src/common/schemas/customer.schema';
import { CustomerDto } from './dto/customer.dto';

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
  ): Promise<Paginated<CustomerDto>> {
    const paginatedResult = await this.paginationService.paginate(
      this.customerModel,
      page,
      limit,
      filter,
      ['mobile', 'email'], // Specify fields to apply search logic
    );

    // Automatically transform items to match ProductDto structure
    const transformedItems = plainToInstance(
      CustomerDto,
      paginatedResult.items,
      {
        excludeExtraneousValues: true,
      },
    );

    return {
      items: transformedItems,
      pages: paginatedResult.pages,
    };
  }

  async findOne(id: string): Promise<CustomerDto> {
    const customer = await this.customerModel.findById(id);
    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    // Automatically transform items to match ProductDto structure
    const transformedItems = plainToInstance(CustomerDto, customer, {
      excludeExtraneousValues: true, // Ensures only @Expose fields are included
    });

    return transformedItems;
  }
}
