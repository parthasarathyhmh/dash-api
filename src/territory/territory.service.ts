import { Injectable } from '@nestjs/common';

@Injectable()
export class TerritoryService {
  findAll() {
    return {
      items: [],
      pages: {
        currentPage: 1,
        totalPages: 1,
        count: 0,
        limit: 10,
        offset: 0,
      },
    };
  }

  findOne(id: number) {
    return `This action returns a #${id} territory`;
  }
}
