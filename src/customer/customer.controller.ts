import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Customer } from 'src/common/schemas/customer.schema';
import { CustomerService } from './customer.service';
import {
  UpdateCustomerDto,
  UpdateCustomerResponse,
} from './dto/update-customer.dto';

@ApiTags('Customer')
@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Get()
  @ApiOperation({ summary: 'Customer List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Customer>> {
    const { page, limit } = query;
    return this.customerService.findAll(page, limit, filter);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Customer details' })
  async findOne(@Param('id') id: string): Promise<Customer> {
    return this.customerService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Edit Customer' })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateCustomerDto,
  ): Promise<UpdateCustomerResponse> {
    return this.customerService.update(id, updateDto);
  }
}
