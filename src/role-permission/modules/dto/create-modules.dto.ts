// export class CreatePermissionDto {}
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';

export enum Module {
  BANNERS = 'BANNERS',
  BRANDS = 'BRANDS',
  CARTS = 'CARTS',
  CATEGORY = 'CATEGORY',
  CMS = 'CMS',
  CONFIG = 'CONFIG',
  COUPONS = 'COUPONS',
  CUSTOMER = 'CUSTOMER',
  DATA = 'DATA',
  DISCOUNTS = 'DISCOUNTS',
  EXPRESSINVENTORY = 'EXPRESSINVENTORY',
  MAGENTORULES = 'MAGENTORULES',
  NORMALDELIVERY = 'NORMALDELIVERY',
  ORDERS = 'ORDERS',
  PRICE = 'PRICE',
  PRICEGROUPS = 'PRICEGROUPS',
  PRODUCT = 'PRODUCT',
  ROUTING = 'ROUTING',
  SALESREPS = 'SALESREPS',
  TAXES = 'TAXES',
  TAXGROUPS = 'TAXGROUPS',
  TERRITORY = 'TERRITORY',
  USER = 'USER',
  LAST_SYNC_DELTA = 'LAST_SYNC_DELTA',
  LAST_SYNC_FULL = 'LAST_SYNC_FULL',
}
export enum Actions {
  MANAGE = 'MANAGE',
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}
export class CreateModulesDto {
  @IsEnum(Module)
  @IsString()
  @IsNotEmpty()
  readonly moduleName: Module;
}
