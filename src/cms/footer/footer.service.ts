import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CreateFooterDto } from './dto/create-footer.dto';
import { UpdateFooterResponseDto } from './dto/update-footer.dto';
import { Footer, FooterDocument } from './schema/footer.schema';

@Injectable()
export class FooterService {
  constructor(
    @InjectModel(Footer.name)
    private readonly footerModel: Model<FooterDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(createFooterDto: CreateFooterDto): Promise<Footer> {
    const footer = new this.footerModel(createFooterDto);
    return footer.save();
  }

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Footer>> {
    return this.paginationService.paginate(
      this.footerModel,
      page,
      limit,
      filter,
    );
  }

  async findOne(id: string): Promise<Footer> {
    const footer = await this.footerModel.findById(id).exec();
    if (!footer) {
      throw new NotFoundException(`Footer with ID '${id}' not found.`);
    }
    return footer;
  }

  async update(
    id: string,
    updateFooterDto: CreateFooterDto,
  ): Promise<UpdateFooterResponseDto> {
    const footer = await this.footerModel.findById(id).exec();
    if (!footer) {
      throw new NotFoundException(`Footer with ID '${id}' not found.`);
    }

    // Update footer fields
    Object.assign(footer, updateFooterDto);
    const updatedFooter = await footer.save();

    return { message: `Footer updated successfully`, updatedFooter };
  }

  async remove(id: string): Promise<void> {
    const result = await this.footerModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Footer with ID '${id}' not found.`);
    }
  }
}
