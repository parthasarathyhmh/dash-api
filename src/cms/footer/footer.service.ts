import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Page, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { PageDocument } from '../pages/schema/page.schema';
import { CreateFooterDto } from './dto/create-footer.dto';
import {
  UpdateFooterDto,
  UpdateFooterResponseDto,
} from './dto/update-footer.dto';
import { Footer, FooterDocument } from './schema/footer.schema';

@Injectable()
export class FooterService {
  constructor(
    @InjectModel(Footer.name)
    private readonly footerModel: Model<FooterDocument>,
    private readonly paginationService: PaginationService,
    @InjectModel(Page.name) private readonly pageModel: Model<PageDocument>,
  ) {}

  async create(createFooterDto: CreateFooterDto): Promise<Footer> {
    const existingFooter = await this.footerModel
      .findOne({ slug: createFooterDto.slug })
      .exec();
    if (existingFooter)
      throw new NotFoundException(
        `Footer with slug '${createFooterDto.slug}' already exist`,
      );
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
    updateFooterDto: UpdateFooterDto,
  ): Promise<UpdateFooterResponseDto> {
    // Check if slug already exists for another document
    const idExists = await this.footerModel.exists({
      slug: updateFooterDto.slug,
      _id: { $ne: id },
    });

    if (idExists) {
      throw new NotFoundException(
        `Footer with slug '${updateFooterDto.slug}' already exists.`,
      );
    }

    const updatedFooter = await this.footerModel.findByIdAndUpdate(
      id,
      updateFooterDto,
      { new: true, runValidators: true },
    );

    if (!updatedFooter) {
      throw new NotFoundException(`Footer with ID '${id}' not found.`);
    }

    //update the footerContent in page collection
    await this.updatePage(id, updateFooterDto);

    return { message: `Footer updated successfully`, updatedFooter };
  }

  async remove(id: string): Promise<void> {
    const result = await this.footerModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Footer with ID '${id}' not found.`);
    }
  }

  async updatePage(
    id: string,
    updateFooterDto: UpdateFooterDto,
  ): Promise<void> {
    const { projectId, ...remainingData } = updateFooterDto;
    await this.pageModel.updateMany(
      { footer: id },
      { $set: { footerContent: remainingData } },
    );
  }
}
