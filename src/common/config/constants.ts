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
    ROLES: {
      id: '1',
      name: 'Roles',
      parent: 'User Management',
      parentPriority: 1,
      subModulePriority: 1,
    },
    USERS: {
      id: '2',
      name: 'Users',
      parent: 'User Management',
      parentPriority: 1,
      subModulePriority: 2,
    },
    SETTINGS: {
      id: '3',
      name: 'Settings',
      parent: 'Settings',
      parentPriority: 2,
      subModulePriority: 1,
    },
    PAGES: {
      id: '4',
      name: 'Pages',
      parent: 'CMS',
      parentPriority: 3,
      subModulePriority: 1,
    },
    BANNERS: {
      id: '5',
      name: 'Banners',
      parent: 'CMS',
      parentPriority: 3,
      subModulePriority: 2,
    },
    FOOTERS: {
      id: '6',
      name: 'Footers',
      parent: 'CMS',
      parentPriority: 3,
      subModulePriority: 3,
    },
    CUSTOMER: {
      id: '7',
      name: 'Customer',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 1,
    },
    PRODUCT: {
      id: '8',
      name: 'Product',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 2,
    },
    CATEGORY: {
      id: '9',
      name: 'Category',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 3,
    },
    PRICE: {
      id: '10',
      name: 'Price',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 4,
    },
    TAXES: {
      id: '11',
      name: 'Taxes',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 5,
    },
    CATALOGRULE: {
      id: '12',
      name: 'Catalog Rule',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 6,
    },
    SALESRULE: {
      id: '13',
      name: 'Sales Rule',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 7,
    },
    EXPRESSINVENTORY: {
      id: '14',
      name: 'Express Inventory',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 8,
    },
    NORMALINVENTORY: {
      id: '15',
      name: 'Normal Inventory',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 9,
    },
    ROUTING: {
      id: '16',
      name: 'Routing',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 10,
    },
    LASTMILETERRITORY: {
      id: '17',
      name: 'Lastmile Territory',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 11,
    },
    ORDERS: {
      id: '18',
      name: 'Orders',
      parent: 'Master Data',
      parentPriority: 4,
      subModulePriority: 12,
    },
  },
};
