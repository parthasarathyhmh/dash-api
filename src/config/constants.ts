export type Config = {
  ACTIONS: {
    CREATE: string;
    READ: string;
    UPDATE: string;
    DELETE: string;
    MANAGE: string;
  };
  MODULES: {
    ROLES: string;
    USER: string;
    SETTINGS: string;
    PAGES: string;
    BANNERS: string;
    FOOTERS: string;
    CUSTOMER: string;
    PRODUCT: string;
    CATEGORY: string;
    PRICE: string;
    TAXES: string;
    CATALOGRULE: string;
    SALESRULE: string;
    EXPRESSINVENTORY: string;
    NORMALINVENTORY: string;
    ROUTING: string;
    LASTMILETERRITORY: string;
    ORDERS: string;
  };
};

export const CONFIG: Config = {
  ACTIONS: {
    CREATE: '1',
    READ: '2',
    UPDATE: '3',
    DELETE: '4',
    MANAGE: '5',
  },
  MODULES: {
    ROLES: '1',
    USER: '2',
    SETTINGS: '3',
    PAGES: '4',
    BANNERS: '5',
    FOOTERS: '6',
    CUSTOMER: '7',
    PRODUCT: '8',
    CATEGORY: '9',
    PRICE: '10',
    TAXES: '11',
    CATALOGRULE: '12',
    SALESRULE: '13',
    EXPRESSINVENTORY: '14',
    NORMALINVENTORY: '15',
    ROUTING: '16',
    LASTMILETERRITORY: '17',
    ORDERS: '18',
  },
};
