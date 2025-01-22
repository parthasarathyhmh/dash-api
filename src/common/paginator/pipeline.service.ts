export const getModulePipeline = (moduleName: string): any[] => {
  const pipelines: Record<string, any[]> = {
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
      {
        $project: {
          dtCode: 1,
          quantity: 1,
          'sku.sku': 1,
          'sku.name': 1,
          'sku.price': 1,
          isUnlimited: 1,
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
      {
        $project: {
          price: 1,
          ecc_discount: 1,
          'sku.sku': 1,
          'sku.name': 1,
          'sku.price': 1,
          pricegroup: 1,
        },
      },
    ],
  };

  // Return the pipeline for the module or an empty array
  return pipelines[moduleName] || [];
};
