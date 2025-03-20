import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Customer } from 'src/common/schemas/customer.schema';
import {
  UpdateCustomerDto,
  UpdateCustomerResponse,
} from './dto/update-customer.dto';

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
      undefined,
      ['-passwordHash'],
    );
  }

  async findOne(id: string): Promise<Customer> {
    const customer = await this.customerModel.findById(id);
    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  async update(
    id: string,
    updateDto: UpdateCustomerDto,
  ): Promise<UpdateCustomerResponse> {
    const { email, mobile } = updateDto;

    const existingData = await this.customerModel.findOne({
      $or: [{ email }, { mobile }],
      _id: { $ne: id },
    });

    if (existingData) {
      const duplicatedField =
        existingData.email === existingData.email ? 'email' : 'mobile';
      throw new BadRequestException(`The ${duplicatedField} is already exist.`);
    }

    const customer = await this.customerModel
      .findByIdAndUpdate(id, { ...updateDto }, { new: true })
      .exec();

    if (!customer) {
      throw new NotFoundException(`Customer not found`);
    }

    return { message: `Customer updated successfully`, customer };
  }
}
