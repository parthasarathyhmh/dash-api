import { Model, SortOrder } from 'mongoose';
import { FilterDto, Page } from '../dtos/pagination-dto';
import { getModulePipeline } from './pipeline.service';

export class PaginationService {
  async paginate<T>(
    model: Model<T>,
    page: number,
    limit: number,
    filter: FilterDto,
    populateFields?: string[],
    excludeFields?: string[],
    moduleName?: string,
  ): Promise<{ items: T[]; pages: Page }> {
    const skip = (page - 1) * limit;
    const { search, filters, sortField, sortOrder, projectId } = filter;

    // Initialize query for simple mode
    const query: Record<string, any> = {
      ...(projectId && { projectId }), // Add projectId only if it exists
    };

    // Search logic
    if (search) {
      const searchConditions = this.buildSearchConditions(search, model);
      if (searchConditions.length > 0) {
        query.$and = searchConditions;
      }
    }
    console.log(JSON.stringify(query));
    // Apply field-specific filters
    if (filters) {
      const validFilters = Object.entries(filters).filter(
        ([_, value]) => value !== undefined && value !== null && value !== '',
      );
      for (const [key, value] of validFilters) {
        // If filter is multi select, convert it to an array
        if (value.includes(',')) {
          query[key] = { $in: value.split(',') };
        } else {
          query[key] = value;
        }
      }
    }

    // Sorting options
    const sortOptions: Record<string, SortOrder> = sortField
      ? { [sortField]: sortOrder === 'ASC' ? 1 : -1 }
      : { _id: 1 };

    // module specific
    if (moduleName) {
      // Fetch the pipeline dynamically
      const modulePipeline = getModulePipeline(moduleName);
      const aggregationPipeline = [...modulePipeline, { $match: query }];
      if (page !== undefined && limit !== undefined) {
        aggregationPipeline.push(
          { $skip: (page - 1) * limit },
          { $limit: limit },
        );
      }
      // Apply sorting
      aggregationPipeline.push({ $sort: sortOptions });

      const [data, total] = await Promise.all([
        model.aggregate(aggregationPipeline),
        model.countDocuments(query),
      ]);

      const paginationMeta = this.pageData(page, limit, total);
      return { items: data, pages: paginationMeta };
    } else {
      // Simple query mode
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
      return { items: data, pages: paginationMeta };
    }
  }

  private buildSearchConditions<T>(
    search: Record<string, string>,
    model: Model<T>,
  ): Record<string, any>[] {
    const searchConditions: Record<string, any>[] = [];
    const schemaPaths = model.schema.paths;

    for (const [key, value] of Object.entries(search)) {
      if (!value) continue; // Skip undefined, null, or empty values

      if (key.includes('.')) {
        // Handle nested fields (e.g., sku.name)
        const [parentField, childField] = key.split('.');
        const schemaType = schemaPaths[parentField];

        if (schemaType) {
          if (schemaType.instance === 'Array') {
            // Use $elemMatch for searching inside an array of objects
            searchConditions.push({
              [`${parentField}.${childField}`]: {
                $regex: value,
                $options: 'i',
              },
            });
          } else {
            // Handle nested object fields normally
            searchConditions.push({
              [`${parentField}.${childField}`]: {
                $regex: value,
                $options: 'i',
              },
            });
          }
        } else {
          throw new Error(`Unsupported nested field: ${key}`);
        }
      } else {
        // Handle top-level fields
        const schemaType = schemaPaths[key];

        if (schemaType?.instance === 'String') {
          searchConditions.push({ [key]: { $regex: value, $options: 'i' } });
        } else if (schemaType?.instance === 'Number') {
          searchConditions.push({ [key]: Number(value) });
        } else {
          throw new Error(`Unsupported field type for search: ${key}`);
        }
      }
    }

    return searchConditions;
  }

  public pageData(page: number, limit: number, total: number): Page {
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
