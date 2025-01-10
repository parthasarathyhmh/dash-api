import { Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class FilterPipe implements PipeTransform {
  transform(value: Record<string, any>) {
    const filters: Record<string, any> = {};
    const search: Record<string, any> = {};

    for (const [key, val] of Object.entries(value)) {
      if (key.startsWith('filter[') && key.endsWith(']')) {
        const field = key.slice(7, -1); // Extract field name from 'filter[<field>]'
        filters[field] = val;
        delete value[key]; // Remove the original 'filter[<field>]' key
      } else if (key.startsWith('search[') && key.endsWith(']')) {
        const field = key.slice(7, -1); // Extract field name from 'search[<field>]'
        search[field] = val;
        delete value[key]; // Remove the original 'filter[<field>]' key
      }
    }

    // Return the updated object with extracted filters and search
    return { ...value, filters, search };
  }
}
