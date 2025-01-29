import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { CreatePageDto } from './dto/create-page.dto';
import { UpdatePageDto } from './dto/update-page.dto';
import { Page, PageDocument } from './schema/page.schema';

@Injectable()
export class PageService {
  constructor(
    @InjectModel(Page.name) private readonly pageModel: Model<PageDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(createPageDto: CreatePageDto) {
    const page = new this.pageModel(createPageDto);
    return page.save();
  }

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Page>> {
    return this.paginationService.paginate(this.pageModel, page, limit, filter);
  }

  async findOne(id: string) {
    const page = await this.pageModel.findById(id).exec();
    if (!page) throw new NotFoundException(`Page with ID ${id} not found`);
    return page;
  }

  async update(id: string, updatePageDto: UpdatePageDto) {
    const updatedPage = await this.pageModel
      .findByIdAndUpdate(id, updatePageDto, { new: true })
      .exec();
    if (!updatedPage)
      throw new NotFoundException(`Page with ID ${id} not found`);
    return updatedPage;
  }

  async delete(id: string) {
    const deletedPage = await this.pageModel.findByIdAndDelete(id).exec();
    if (!deletedPage)
      throw new NotFoundException(`Page with ID ${id} not found`);
    return deletedPage;
  }
}
