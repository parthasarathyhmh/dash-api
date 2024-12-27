import { Injectable } from '@nestjs/common';
import {
  FilterQuery,
  Model,
  PipelineStage,
  QueryOptions,
  Types,
  UpdateQuery,
} from 'mongoose';
import {
  PaginatorSchema,
  PaginatorSchematicsInterface,
} from 'src/common/paginator/paginator.schema';
import { IGenericRepository } from './IGenericRepository';
import { Projection } from './types';
type SortOrder = 1 | -1;

@Injectable()
export class GenericRepository<T> implements IGenericRepository<T> {
  constructor(protected readonly model: Model<T>) {}

  async findAll(
    query: FilterQuery<T> = {},
    options: QueryOptions = {
      skip: 0,
      limit: 10,
      lean: true,
      sort: {},
    },
    projection?: Projection<T>,
    sortField?: string,
    sortOrder?: 'ascend' | 'descend',
    module?: string,
  ): Promise<PaginatorSchematicsInterface<T>> {
    const sortOptions: Record<string, SortOrder> = sortField
      ? { [sortField]: sortOrder === 'ascend' ? 1 : -1 }
      : {};

    const modulePipelines: Record<string, PipelineStage[]> = {
      Order: [
        {
          $lookup: {
            from: 'customers',
            localField: 'customer_id',
            foreignField: '_id',
            as: 'customer_id',
          },
        },
        {
          $unwind: {
            path: '$customer_id',
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $addFields: {
            fullName: {
              $concat: ['$customer_id.firstname', ' ', '$customer_id.lastname'],
            },
          },
        },
      ],
      Tax: [
        {
          $lookup: {
            from: 'products',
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
      ExpressInventory: [
        {
          $lookup: {
            from: 'products',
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
      NormalInventory: [
        {
          $lookup: {
            from: 'products',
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
      MagentoRule: [
        {
          $lookup: {
            from: 'coupons',
            localField: 'rule_id',
            foreignField: 'rule_id',
            as: 'rule_id',
          },
        },
        {
          $unwind: {
            path: '$rule_id',
            preserveNullAndEmptyArrays: true,
          },
        },
      ],
    };

    const modifiedQuery = { ...query } as Record<string, any>;
    console.log(query);
    if (module === 'Customer' || module == 'Product' || module == 'Order') {
      Object.entries(modifiedQuery).forEach(([key, value]) => {
        modifiedQuery[key] = Array.isArray(value) ? { $in: value } : value;
        if (key == 'createdAt' || key == 'expected_delivery_date') {
          modifiedQuery[key] = Array.isArray(value)
            ? {
                $gte: key == 'createdAt' ? new Date(value[0]) : value[0],
                $lte: key == 'createdAt' ? new Date(value[1]) : value[1],
              }
            : value;
        }
      });
    }
    console.log(modifiedQuery);
    const buildPipeline = (isCountPipeline = false): PipelineStage[] => [
      ...(module && modulePipelines[module] ? modulePipelines[module] : []),
      { $match: modifiedQuery },
      ...(isCountPipeline
        ? [{ $count: 'total' }]
        : [
            { $addFields: { name: { $trim: { input: '$name' } } } },
            { $sort: sortOptions },
            { $skip: +options.skip ?? 0 },
            { $limit: +options.limit ?? 10 },
          ]),
    ];

    const [data, countResult] = await Promise.all([
      this.model.aggregate(buildPipeline()).exec(),
      this.model.aggregate(buildPipeline(true)).exec(),
    ]);

    const total = countResult[0]?.total || 0;
    const page = options.skip / options.limit ?? 0;

    return PaginatorSchema.build<T>(
      total,
      data,
      page,
      options.limit ?? 10,
      true,
    );
  }

  findById(id: Types.ObjectId, options?: QueryOptions<unknown>): Promise<T> {
    return this.model.findById(id, {}, options).exec();
  }

  async findRoleByPermissionId(permissionName: string): Promise<Array<T>> {
    return this.model
      .find({
        permissions: permissionName,
      })
      .exec();
  }
  async findAdminByRoleId(roleId: string) {
    return this.model
      .find({
        role: roleId,
      })
      .exec();
  }

  async findAllPaginated(
    query?: FilterQuery<T>,
    options: QueryOptions = {
      skip: 0,
      limit: 10,
      lean: true,
      sort: {},
    },
    projection?: Projection<T>,
    sortField?: string,
    sortOrder?: 'ascend' | 'descend',
  ): Promise<PaginatorSchematicsInterface<T>> {
    const sortOptions = sortField
      ? { [sortField]: sortOrder === 'ascend' ? 1 : -1 }
      : {};

    const [total, data] = await Promise.all([
      this.model.countDocuments(query).exec(),
      this.model
        .find(query, projection, { ...options, sort: sortOptions })
        .exec(),
    ]);

    const page = options.skip / options.limit ?? 0;

    return PaginatorSchema.build<T>(
      total,
      data,
      page,
      options.limit ?? 10,
      true,
    );
  }

  first(): Promise<T> {
    throw new Error('Method not implemented.');
  }

  async update(id: string, data: UpdateQuery<T>): Promise<T> {
    return this.model
      .findByIdAndUpdate(id, data, { new: true })
      .exec() as Promise<T>;
  }
  create<DTO = any>(data: DTO): Promise<T> {
    return this.model.create(data);
  }
  delete(id: Types.ObjectId): Promise<T> {
    return this.model.findByIdAndDelete(id).exec();
  }
}
