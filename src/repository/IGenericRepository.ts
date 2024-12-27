import { FilterQuery, QueryOptions } from 'mongoose';
import { PaginatorSchematicsInterface } from 'src/common/paginator/paginator.schema';
import { Projection } from './types';

export interface IGenericRepository<T> {
  findAll(
    query?: FilterQuery<T>,
    options?: QueryOptions,
    projection?: Projection<T>,
  ): Promise<PaginatorSchematicsInterface<T>>;
}
