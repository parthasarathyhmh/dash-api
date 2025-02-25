import { FilterDto, Paginated } from '@/common/dtos/pagination-dto';
import { PaginationService } from '@/common/paginator/paginator.service';
import {
  Distributor,
  DistributorDocument,
} from '@/common/schemas/distributor.schema';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class DistributorsService {
  constructor(
    @InjectModel(Distributor.name)
    private readonly DistributorModel: Model<DistributorDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Distributor>> {
    return this.paginationService.paginate(
      this.DistributorModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string): Promise<Distributor> {
    const Distributor = await this.DistributorModel.findById(id);
    if (!Distributor) {
      throw new NotFoundException('Distributor not found');
    }

    return Distributor;
  }
}
