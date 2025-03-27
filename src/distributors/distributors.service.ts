import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AzureStorageService } from 'src/common/azure/azur.storage.service';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import {
  Distributor,
  DistributorDocument,
} from 'src/common/schemas/distributor.schema';
import {
  DistributorResponseDto,
  DistributorUpdateDto,
} from './dto/distributor-update.dto';

@Injectable()
export class DistributorsService {
  constructor(
    @InjectModel(Distributor.name)
    private readonly DistributorModel: Model<DistributorDocument>,
    private readonly paginationService: PaginationService,
    private readonly azureStorageService: AzureStorageService,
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

  async update(
    body: { fields: Record<string, any>; files: Record<string, any> },
    id: string,
  ): Promise<DistributorResponseDto> {
    const { fields, files } = body;

    const updatedData: Partial<DistributorUpdateDto> = {
      ...fields,
    };

    // Handle image upload only if files are provided
    if (files.logoPic) {
      const logoPicUrl = await this.azureStorageService.uploadFile(
        files.logoPic.buffer,
        files.logoPic.filename,
        files.logoPic.mimetype,
        'distributors',
      );
      updatedData.logoPic = logoPicUrl;
    }

    // Remove undefined values
    Object.keys(updatedData).forEach(
      (key) =>
        updatedData[key as keyof DistributorUpdateDto] === undefined &&
        delete updatedData[key as keyof DistributorUpdateDto],
    );

    const distributor = await this.DistributorModel.findByIdAndUpdate(
      id,
      updatedData,
      { new: true },
    );

    if (!distributor) throw new NotFoundException(`Distributor not found.`);

    return { message: `Distributor updated successfully.`, distributor };
  }
}
