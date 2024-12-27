import { IsEnum, IsNotEmpty, IsOptional, IsString, NotEquals } from '@nestjs/class-validator';
import { Type } from '@nestjs/class-transformer';
export enum SchemaMap {
  BANNERS = 'Banner',
  BRANDS = 'Brands',
  Cart = 'Cart',
  CUSTOMER = 'Customer',
  CATEGORY = 'Category',
  ORDER = 'Order',
  // PAYMENTMETHOD = 'PaymentMethod',
  PRODUCT = 'Product',
  USER = 'User',
  COUPONS = 'Coupons',
  DISCOUNT = 'Discount',
  EXPRESSINVENTORY = 'ExpressInventory',
  LAST_SYNC_DELTA = 'last_sync_delta',
  LAST_SYNC_FULL = 'last_sync_full',
  MAGENTO_RULE = 'MagentoRule',
  NORMAL_INVENTORY = 'NormalInventory',
  PRICE = 'Price',
  PRICEGROUPS = 'Pricegroups',
  ROUTING = 'Routing',
  SALESREP = 'SalesRep',
  TAX = 'Tax',
  TAXGROUPS = 'Taxgroups',
  PERMISSIONS = 'Permissions',
  ROLES = 'Roles',
}
export default class Paginator {
  @IsOptional()
  @Type(() => Number)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  limit?: number;

  @IsOptional()
  @Type(() => Number)
  skip?: number;

  @IsOptional()
  @IsString()
  @Type(() => String)
  sortField?: string;

  @IsOptional()
  @IsString()
  sortOrder: 'ascend' | 'descend' = 'ascend';

  @IsOptional()
  @IsString()
  @Type(() => String)
  filters?: string;
  
  @IsOptional()
  @IsString()
  @Type(() => String)
  firstname?: string;
  
  @IsNotEmpty()
  @IsString()
  @IsEnum(SchemaMap)
  @Type(() => String)
  module?: string;

}
