import { Injectable, PipeTransform } from '@nestjs/common';
import Paginator from './paginator';

@Injectable()
export default class PaginatorTransformPipe implements PipeTransform {
  transform({
    page,
    limit,
    sortOrder,
    sortField,
    filters,
    module,
  }: Paginator): Paginator {
    let parseFilter;
    if (filters) {
      parseFilter = JSON.parse(filters);
      Object.keys(parseFilter).forEach((key) => {
        if (parseFilter[key] === '') {
          delete parseFilter[key];
        }
      });
    }
    let skip = 0;
    if (!page || page === 1) {
      page = 0;
    } else {
      page--;
    }

    if (!limit) {
      limit = 10;
    }
    if (page && limit) {
      skip = page * limit;
    }
    return {
      page,
      limit,
      skip,
      sortOrder,
      sortField,
      filters: parseFilter,
      module,
    };
  }
}
