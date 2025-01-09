import { Model, SortOrder } from 'mongoose';
import { FilterDto, Page } from '../dtos/pagination-dto';

export class PaginationService {
  async paginate<T>(
    model: Model<T>,
    page: number,
    limit: number,
    filter: FilterDto,
    searchFields?: string[],
  ) {
    console.log(filter);
    const skip = (page - 1) * limit;

    const { search, filters, sortField, sortOrder } = filter;

    const query: Record<string, any> = {};

    // Apply search logic
    if (search && searchFields && searchFields.length > 0) {
      query.$or = searchFields.map((field) => ({
        [field]: { $regex: search, $options: 'i' },
      }));
    }

    // Apply field-specific filters
    if (filters) {
      Object.assign(query, filters);
    }

    // Build sort options
    const sortOptions: Record<string, SortOrder> = sortField
      ? { [sortField]: sortOrder === 'ASC' ? 1 : -1 }
      : {};
    console.log(JSON.stringify(query));
    // Execute query with pagination
    const [data, total] = await Promise.all([
      model.find(query).sort(sortOptions).skip(skip).limit(limit).exec(),
      model.countDocuments(query),
    ]);

    const paginationMeta = this.pageData(page, limit, total);

    return {
      items: data,
      pages: paginationMeta,
    };
  }

  pageData(page: number, limit: number, total: number): Page {
    const totalPages = Math.ceil(total / limit);
    return {
      currentPage: page,
      totalPages,
      count: total,
      limit,
      offset: (page - 1) * limit,
    };
  }
}
