// import { CONFIG } from '@/common/config/constants';
// import { Injectable, Logger } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import * as argon2 from 'argon2';
// import { randomBytes } from 'crypto';
// import { Model } from 'mongoose';
// import { Admin, AdminDocument } from '../src/auth/schemas/admin.schema';
// import {
//   Role,
//   RolesDocument,
// } from '../src/role-permission/roles/schemas/roles.schema';

// const ARGON2_MEM = 1024; // Reduced memory cost to 1024 KiB (1 MiB)
// const SALT_LENGTH = 16;

// @Injectable()
// export class SeederService {
//   private readonly logger = new Logger(SeederService.name);

//   constructor(
//     @InjectModel(Admin.name) private readonly adminModel: Model<AdminDocument>,
//     @InjectModel(Role.name) private readonly roleModel: Model<RolesDocument>,
//   ) {}

//   async seed() {
//     await this.seedRoles();
//     await this.seedAdmin();
//   }

//   private async seedRoles() {
//     const roleExists = await this.roleModel.findOne({
//       roleName: 'Super Admin',
//     });
//     if (!roleExists) {
//       await this.roleModel.insertMany([
//         {
//           roleName: 'Super Admin',
//           permissions: Object.keys(CONFIG.MODULES).reduce((acc, key) => {
//             acc[CONFIG.MODULES[key].id] = Object.values(CONFIG.ACTIONS);
//             return acc;
//           }, {}),
//         },
//       ]);

//       this.logger.log('✅ Role inserted successfully.');
//     } else {
//       this.logger.log('⚠️ Role already exist.');
//     }
//   }

//   private async seedAdmin() {
//     const adminExists = await this.adminModel.findOne({
//       email: 'super-admin@unilever.com',
//     });
//     if (!adminExists) {
//       const salt = randomBytes(SALT_LENGTH);
//       const hashedPassword = await argon2.hash('Admin@1234', {
//         salt,
//         timeCost: 3,
//         memoryCost: ARGON2_MEM,
//         parallelism: 1,
//       });
//       const adminRole = await this.roleModel.findOne({
//         roleName: 'Super Admin',
//       });

//       await this.adminModel.create({
//         name: 'Super Admin',
//         email: 'super-admin@unilever.com',
//         password: hashedPassword,
//         roles: adminRole ? [adminRole._id] : [],
//         isActive: true,
//       });

//       this.logger.log('✅ Admin inserted successfully.');
//     } else {
//       this.logger.log('⚠️ Admin already exists.');
//     }
//   }
// }
