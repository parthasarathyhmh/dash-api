import { IsEnum, IsNotEmpty, IsString } from 'class-validator';

export enum Module {
  WORKSPACE = 'Workspace',
  PROJECT = 'Project',
  ROLES = 'Roles',
  USER = 'Users',
  SETTINGS = 'Settings',
  PAGES = 'Pages',
  BANNERS = 'Banners',
  FOOTERS = 'Footers',
  CUSTOMER = 'Customer',
  PRODUCT = 'Product',
  CATEGORY = 'Category',
  PRICE = 'Price',
  TAXES = 'Taxes',
  CATALOGRULE = 'Catalog Rule',
  SALESRULE = 'Sales Rule',
  EXPRESSINVENTORY = 'Express Inventory',
  NORMALINVENTORY = 'Normal Inventory',
  ROUTING = 'Routing',
  LASTMILETERRITORY = 'Lastmile Territory',
  ORDERS = 'Orders',
  DISTRIBUTORS = 'Distributors',
}

export enum Actions {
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
