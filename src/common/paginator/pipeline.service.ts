export const getModulePipeline = (moduleName: string): any[] => {
  const pipelines: Record<string, any[]> = {
    Admin: [
      {
        $lookup: {
          from: 'roles', // The actual collection name in MongoDB
          localField: 'roles', // Field in Admin schema
          foreignField: '_id', // Field in Roles schema
          as: 'roles', // Alias for joined roles
        },
      },
    ],
    Inventory: [
      {
        $lookup: {
          from: 'product',
          localField: 'sku',
          foreignField: 'sku',
          as: 'sku',
        },
      },
      {
        $unwind: {
          path: '$sku',
          preserveNullAndEmptyArrays: true,
        },
      },
    ],
    Tax: [
      {
        $lookup: {
          from: 'product',
          localField: 'sku',
          foreignField: 'sku',
          as: 'sku',
        },
      },
      {
        $unwind: {
          path: '$sku',
          preserveNullAndEmptyArrays: true,
        },
      },
    ],
    Price: [
      {
        $lookup: {
          from: 'product',
          localField: 'sku',
          foreignField: 'sku',
          as: 'sku',
        },
      },
      {
        $unwind: {
          path: '$sku',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'pricegroups',
          localField: 'price_group',
          foreignField: 'price_group',
          as: 'pricegroup',
        },
      },
      {
        $unwind: {
          path: '$pricegroup',
          preserveNullAndEmptyArrays: true,
        },
      },
    ],
  };

  // Return the pipeline for the module or an empty array
  return pipelines[moduleName] || [];
};
