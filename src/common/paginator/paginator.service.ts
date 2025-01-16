import { Model, SortOrder } from 'mongoose';
import { FilterDto, Page } from '../dtos/pagination-dto';

export class PaginationService {
  async paginate<T>(
    model: Model<T>,
    page: number,
    limit: number,
    filter: FilterDto,
    populateFields?: string[],
    excludeFields?: string[],
  ): Promise<{ items: T[]; pages: Page }> {
    console.log(filter);
    const skip = (page - 1) * limit;

    const { search, filters, sortField, sortOrder } = filter;

    const query: Record<string, any> = {};

    // Apply search logic
    if (search) {
      const searchConditions = this.buildSearchConditions(search, model);
      if (searchConditions.length > 0) {
        query.$and = searchConditions;
      }
    }

    // Apply field-specific filters
    if (filters) {
      const validFilters = Object.entries(filters).filter(
        ([_, value]) => value !== undefined && value !== null && value !== '',
      ); // Exclude empty or null filter values

      for (const [key, value] of validFilters) {
        query[key] = value;
      }
    }

    // Build sort options
    const sortOptions: Record<string, SortOrder> = sortField
      ? { [sortField]: sortOrder === 'ASC' ? 1 : -1 }
      : {};
    console.log(JSON.stringify(query));

    const [data, total] = await Promise.all([
      model
        .find(query)
        .select(excludeFields)
        .populate(populateFields)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .exec(),
      model.countDocuments(query),
    ]);

    const paginationMeta = this.pageData(page, limit, total);

    return {
      items: data,
      pages: paginationMeta,
    };
  }

  private buildSearchConditions<T>(
    search: Record<string, string>,
    model: Model<T>,
  ): Record<string, any>[] {
    const searchConditions: Record<string, any>[] = [];
    const schemaPaths = model.schema.paths;

    for (const [key, value] of Object.entries(search)) {
      if (value !== undefined && value !== null && value !== '') {
        const schemaType = schemaPaths[key]; // Get field type from schema
        if (schemaType && schemaType.instance === 'String') {
          // Apply regex only for string fields
          searchConditions.push({ [key]: { $regex: value, $options: 'i' } });
        } else if (schemaType && schemaType.instance === 'Number') {
          // Perform exact match for numeric fields
          searchConditions.push({ [key]: Number(value) });
        } else {
          throw new Error(`Unsupported field type for search: ${key}`);
        }
      }
    }

    return searchConditions;
  }

  private pageData(page: number, limit: number, total: number): Page {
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
