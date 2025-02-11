import { IsEnum, IsNotEmpty, IsString } from 'class-validator';

export enum Module {
  ROLES = 'ROLES',
  USER = 'USER',
  SETTINGS = 'SETTINGS',
  PAGES = 'PAGES',
  BANNERS = 'BANNERS',
  FOOTERS = 'FOOTERS',
  CUSTOMER = 'CUSTOMER',
  PRODUCT = 'PRODUCT',
  CATEGORY = 'CATEGORY',
  PRICE = 'PRICE',
  TAXES = 'TAXES',
  CATALOGRULE = 'CATALOGRULE',
  SALESRULE = 'SALESRULE',
  EXPRESSINVENTORY = 'EXPRESSINVENTORY',
  NORMALINVENTORY = 'NORMALINVENTORY',
  ROUTING = 'ROUTING',
  LASTMILETERRITORY = 'LASTMILETERRITORY',
  ORDERS = 'ORDERS',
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
