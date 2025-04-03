export const getModulePipeline = (moduleName: string): any[] => {
  const pipelines: Record<string, any[]> = {
    Admin: [
      {
        $lookup: {
          from: 'roles', // The actual collection name in MongoDB need to join
          localField: 'roles', // Field in Admin schema
          foreignField: '_id', // Field in Roles schema
          as: 'roles', // Alias for joined roles
        },
      },
    ],
    Project: [
      {
        $lookup: {
          from: 'workspaces',
          localField: 'workspace',
          foreignField: '_id',
          as: 'workspace',
        },
      },
      {
        $unwind: {
          path: '$workspace',
          preserveNullAndEmptyArrays: true, // projects without a workspace also display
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
      {
        $project: {
          _id: 1,
          taxGroup: 1,
          taxAmount: 1,
          'sku.sku': 1,
          'sku.name': 1,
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

    Roles: [
      {
        $lookup: {
          from: 'projects',
          localField: 'projects',
          foreignField: '_id',
          as: 'projects',
        },
      },
      {
        $addFields: {
          projectNames: {
            $cond: {
              if: { $isArray: '$projects' }, //for ProjectNames array in roles grid response
              then: {
                $map: {
                  input: '$projects',
                  as: 'project',
                  in: '$$project.name',
                },
              },
              else: [],
            },
          },
        },
      },
      {
        $unwind: {
          path: '$projects', // Unwind the projects array (if multiple projects exist)
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'workspaces',
          localField: 'projects.workspace',
          foreignField: '_id',
          as: 'projects.workspace',
        },
      },
      {
        $unwind: {
          path: '$projects.workspace', // Unwind `workspace` array
          preserveNullAndEmptyArrays: true,
        },
      },
    ],
  };

  // Return the pipeline for the module or an empty array
  return pipelines[moduleName] || [];
};
