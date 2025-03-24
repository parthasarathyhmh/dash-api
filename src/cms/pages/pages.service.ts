import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Footer, FooterDocument } from '../footer/schema/footer.schema';
import { CreatePageDto } from './dto/create-page.dto';
import { UpdatePageDto, UpdatePageResponseDto } from './dto/update-page.dto';
import { Page, PageDocument } from './schema/page.schema';

@Injectable()
export class PageService {
  constructor(
    @InjectModel(Page.name) private readonly pageModel: Model<PageDocument>,
    @InjectModel(Footer.name)
    private readonly footerModel: Model<FooterDocument>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(createPageDto: CreatePageDto): Promise<Page> {
    const existingPage = await this.pageModel
      .findOne({ slug: createPageDto.slug })
      .exec();
    if (existingPage)
      throw new NotFoundException(
        `Page with slug '${createPageDto.slug}' already exist`,
      );

    const footerId = await this.getFooterIdBySlug(createPageDto.footerSlug);

    const page = new this.pageModel({
      ...createPageDto,
      footer: footerId || undefined,
    });

    return page.save();
  }

  async findAll(
    page = 1,
    limit = 15,
    filter: FilterDto,
  ): Promise<Paginated<Page>> {
    console.log(filter);
    return this.paginationService.paginate(
      this.pageModel,
      page,
      limit,
      filter,
      ['footer'],
    );
  }

  async findOne(id: string): Promise<Page> {
    const page = await this.pageModel.findById(id).exec();
    if (!page) throw new NotFoundException(`Page with ID ${id} not found`);
    return page;
  }

  async update(
    id: string,
    updatePageDto: UpdatePageDto,
  ): Promise<UpdatePageResponseDto> {
    // Check if a page with the given slug already exists (excluding the current page)
    const idExists = await this.pageModel.exists({
      slug: updatePageDto.slug,
      _id: { $ne: id },
    });

    if (idExists) {
      throw new NotFoundException(
        `Page with slug '${updatePageDto.slug}' already exists.`,
      );
    }

    const footerId = await this.getFooterIdBySlug(updatePageDto.footerSlug);

    const updatedPage = await this.pageModel
      .findByIdAndUpdate(
        id,
        {
          ...updatePageDto,
          footer: footerId || undefined,
        },
        { new: true, runValidators: true },
      )
      .exec();

    if (!updatedPage) {
      throw new NotFoundException(`Page with ID '${id}' not found.`);
    }

    return { message: `Page updated successfully`, updatedPage };
  }

  async delete(id: string) {
    const deletedPage = await this.pageModel.findByIdAndDelete(id).exec();
    if (!deletedPage)
      throw new NotFoundException(`Page with ID ${id} not found`);
    return deletedPage;
  }

  private async getFooterIdBySlug(
    footerSlug?: string,
  ): Promise<string | undefined> {
    if (!footerSlug) return undefined;

    const footer = await this.footerModel.findOne({ slug: footerSlug }).exec();
    if (!footer) {
      throw new NotFoundException(
        `Footer with slug '${footerSlug}' not found.`,
      );
    }
    return footer._id.toString();
  }
}
