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

  async complexPaginate<T>(
    model: Model<T>,
    page: number,
    limit: number,
    filter: FilterDto,
    moduleName: string,
  ): Promise<{ items: T[]; pages: Page }> {
    const skip = (page - 1) * limit;

    const { search, filters, sortField, sortOrder } = filter;

    // Initialize query as an array to support spreading
    const query: any[] = [];

    // Apply search logic
    if (search) {
      const searchConditions = this.buildSearchConditions(search, model);
      if (searchConditions.length > 0) {
        query.push({ $match: { $and: searchConditions } });
      }
    }

    // Apply field-specific filters
    if (filters) {
      const validFilters = Object.entries(filters).filter(
        ([_, value]) => value !== undefined && value !== null && value !== '',
      ); // Exclude empty or null filter values

      validFilters.forEach(([key, value]) => {
        query.push({ $match: { [key]: value } });
      });
    }

    // Build sort options
    const sortOptions: Record<string, SortOrder> = sortField
      ? { [sortField]: sortOrder === 'ASC' ? 1 : -1 }
      : {};

    // Module-specific pipelines
    const modulePipelines: Record<string, any[]> = {
      Tax: [
        {
          $lookup: {
            from: 'product',
            localField: 'sku',
            foreignField: 'sku',
            as: 'sku',
          },
        },
        {
          $unwind: {
            path: '$sku',
            preserveNullAndEmptyArrays: true,
          },
        },
      ],
      Price: [
        {
          $lookup: {
            from: 'product',
            localField: 'sku',
            foreignField: 'sku',
            as: 'sku',
          },
        },
        {
          $unwind: {
            path: '$sku',
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $lookup: {
            from: 'pricegroups',
            localField: 'price_group',
            foreignField: 'price_group',
            as: 'pricegroup',
          },
        },
        {
          $unwind: {
            path: '$pricegroup',
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $project: {
            price: 1,
            ecc_discount: 1,
            'sku.sku': 1,
            'sku.name': 1,
            'sku.price': 1,
            pricegroup: 1,
            _id: 0,
          },
        },
      ],
    };

    // Fetch the pipeline for the given module or default to an empty array
    const modulePipeline = modulePipelines[moduleName] || [];

    // Aggregation pipeline
    const aggregationPipeline = [
      ...query,
      ...modulePipeline,
      {
        $skip: skip,
      },
      {
        $limit: limit,
      },
      {
        $sort: sortOptions,
      },
    ];

    const [data, total] = await Promise.all([
      model.aggregate(aggregationPipeline),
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
