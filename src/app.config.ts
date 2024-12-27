export type Config = {
  ACTIONS: {
    CREATE: string;
    READ: string;
    UPDATE: string;
    DELETE: string;
    MANAGE: string;
  };
  MODULES: {
    BANNERS: string;
    BRANDS: string;
    CARTS: string;
    CATEGORY: string;
    CMS: string;
    CONFIG: string;
    COUPONS: string;
    CUSTOMER: string;
    DATA: string;
    DISCOUNTS: string;
    EXPRESSINVENTORY: string;
    MAGENTORULES: string;
    NORMALDELIVERY: string;
    ORDERS: string;
    PRICE: string;
    PRICEGROUPS: string;
    PRODUCT: string;
    ROUTING: string;
    SALESREPS: string;
    TAXES: string;
    TAXGROUPS: string;
    TERRITORY: string;
    USER: string;
    LAST_SYNC_DELTA: string;
    LAST_SYNC_FULL: string;
  };
};

export default (): Config => {
  return {
    ACTIONS: {
      CREATE: '1',
      READ: '2',
      UPDATE: '3',
      DELETE: '4',
      MANAGE: '5',
    },
    MODULES: {
      BANNERS: '1',
      BRANDS: '2',
      CARTS: '3',
      CATEGORY: '4',
      CMS: '5',
      CONFIG: '6',
      COUPONS: '7',
      CUSTOMER: '8',
      DATA: '9',
      DISCOUNTS: '10',
      EXPRESSINVENTORY: '11',
      MAGENTORULES: '12',
      NORMALDELIVERY: '13',
      ORDERS: '14',
      PRICE: '15',
      PRICEGROUPS: '16',
      PRODUCT: '17',
      ROUTING: '18',
      SALESREPS: '19',
      TAXES: '20',
      TAXGROUPS: '21',
      TERRITORY: '22',
      USER: '23',
      LAST_SYNC_DELTA: '24',
      LAST_SYNC_FULL: '25',
    },    
  };
};
