export type ModuleConfig = {
  id: string;
  name: string;
  parent: string;
  parentPriority: number;
  subModulePriority: number;
};

export type Config = {
  ACTIONS: {
    CREATE: string;
    READ: string;
    UPDATE: string;
    DELETE: string;
  };
  MODULES: Record<string, ModuleConfig>;
};

export const CONFIG: Config = {
  ACTIONS: {
    CREATE: '1',
    READ: '2',
    UPDATE: '3',
    DELETE: '4',
  },
  MODULES: {
    WORKSPACE: {
      id: '1',
      name: 'Workspace',
      parent: 'Workspace',
      parentPriority: 1,
      subModulePriority: 0,
    },
    PROJECT: {
      id: '2',
      name: 'Project',
      parent: 'Project',
      parentPriority: 2,
      subModulePriority: 0,
    },
    ROLES: {
      id: '3',
      name: 'Roles',
      parent: 'User Management',
      parentPriority: 3,
      subModulePriority: 1,
    },
    USERS: {
      id: '4',
      name: 'Users',
      parent: 'User Management',
      parentPriority: 3,
      subModulePriority: 2,
    },
    PAGES: {
      id: '5',
      name: 'Pages',
      parent: 'CMS',
      parentPriority: 4,
      subModulePriority: 1,
    },
    BANNERS: {
      id: '6',
      name: 'Banners',
      parent: 'CMS',
      parentPriority: 4,
      subModulePriority: 2,
    },
    FOOTERS: {
      id: '7',
      name: 'Footers',
      parent: 'CMS',
      parentPriority: 4,
      subModulePriority: 3,
    },
    CUSTOMER: {
      id: '8',
      name: 'Customer',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 1,
    },
    PRODUCT: {
      id: '9',
      name: 'Product',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 2,
    },
    CATEGORY: {
      id: '10',
      name: 'Category',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 3,
    },
    PRICE: {
      id: '11',
      name: 'Price',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 4,
    },
    TAXES: {
      id: '12',
      name: 'Taxes',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 5,
    },
    CATALOGRULE: {
      id: '13',
      name: 'Catalog Rule',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 6,
    },
    SALESRULE: {
      id: '14',
      name: 'Sales Rule',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 7,
    },
    EXPRESSINVENTORY: {
      id: '15',
      name: 'Express Inventory',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 8,
    },
    NORMALINVENTORY: {
      id: '16',
      name: 'Normal Inventory',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 9,
    },
    ROUTING: {
      id: '17',
      name: 'Routing',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 10,
    },
    LASTMILETERRITORY: {
      id: '18',
      name: 'Lastmile Territory',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 11,
    },
    ORDERS: {
      id: '19',
      name: 'Orders',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 12,
    },
    DISTRIBUTORS: {
      id: '20',
      name: 'Distributors',
      parent: 'Master Data',
      parentPriority: 5,
      subModulePriority: 13,
    },
  },
};
