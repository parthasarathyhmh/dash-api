import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FilterDto, Paginated } from 'src/common/dtos/pagination-dto';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { Category } from 'src/common/schemas/category.schema';
import {
  UpdateCategoryDto,
  UpdateCategoryResponse,
} from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category.name) private readonly categoryModel: Model<Category>,
    private readonly paginationService: PaginationService,
  ) {}

  async findAll(
    page: number,
    limit: number,
    filter: FilterDto,
  ): Promise<Paginated<Category>> {
    const { search, sortField, sortOrder } = filter;
    const skip = (page - 1) * limit;

    // Build the MongoDB query
    const query: any = {};

    // Fetch categories
    const categories = await this.categoryModel
      .find(query)
      .select(['-category_products'])
      .lean();

    // Flatten the categories to treat parent and child categories individually
    const flattenedCategories = this.flattenCategories(categories);

    // Apply search filter to flattened categories
    const filteredCategories = flattenedCategories.filter((category) =>
      search?.name ? new RegExp(search.name, 'i').test(category.name) : true,
    );

    // Apply sorting
    const sortedCategories = filteredCategories.sort((a, b) => {
      const sortValue = sortOrder === 'ASC' ? 1 : -1;
      return a[sortField] > b[sortField] ? sortValue : -sortValue;
    });

    // Paginate the results
    const paginatedCategories = sortedCategories.slice(skip, skip + limit);
    const paginationMeta = this.paginationService.pageData(
      page,
      limit,
      filteredCategories.length,
    );
    return {
      items: paginatedCategories,
      pages: paginationMeta,
    };
  }

  async update(
    rootParentId: string,
    updateDto: UpdateCategoryDto,
  ): Promise<UpdateCategoryResponse> {
    const rootCategory = await this.categoryModel
      .findOne({ _id: rootParentId })
      .lean();
    if (!rootCategory) {
      throw new NotFoundException('Root parent category not found');
    }

    // Recursively find and update the target category in children
    const updatedCategory = this.recursivelyUpdateCategory(
      rootCategory,
      updateDto.id,
      updateDto,
    );
    if (!updatedCategory) {
      throw new NotFoundException('Category not found within root parent');
    }

    // Update the root category with the modified children structure
    await this.categoryModel.updateOne(
      { _id: rootParentId },
      { $set: rootCategory },
    );

    return {
      message: `Category updated successfully`,
      category: updatedCategory,
    };
  }

  private recursivelyUpdateCategory(
    category: Category,
    id: number,
    updateDto: UpdateCategoryDto,
  ): Category | null {
    // Check if the current category matches
    if (category.id === id) {
      Object.assign(category, updateDto); // Apply updates
      return category;
    }

    // Traverse children
    if (category.children && category.children.length) {
      for (const child of category.children) {
        const updatedChild = this.recursivelyUpdateCategory(
          child,
          id,
          updateDto,
        );
        if (updatedChild) {
          return updatedChild; // Return updated category
        }
      }
    }

    return null;
  }

  private flattenCategories(
    categories: Category[],
    flattened: Category[] = [],
    rootParentId?: string,
  ): Category[] {
    for (const category of categories) {
      const { children, ...rest } = category;

      // Determine the root parent ID
      const newRootParentId = rootParentId ?? (category as any)._id;

      flattened.push({ ...rest, root_parent_id: newRootParentId } as Category);
      if (children && children.length) {
        this.flattenCategories(children, flattened, newRootParentId);
      }
    }
    return flattened;
  }
}
