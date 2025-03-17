import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import {
  Distributor,
  DistributorDocument,
} from 'src/common/schemas/distributor.schema';

@Injectable()
export class DistributorsService {
  constructor(
    @InjectModel(Distributor.name)
    private readonly DistributorModel: Model<DistributorDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page: number,
    limit: number,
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
