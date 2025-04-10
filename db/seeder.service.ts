import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as argon2 from 'argon2';
import { randomBytes } from 'crypto';
import { Model } from 'mongoose';
import { Project, ProjectDocument } from 'src/project/schema/project.schema';
import {
  Workspace,
  WorkspaceDocument,
} from 'src/workspace/schema/workspace.schema';
import { Admin, AdminDocument } from '../src/auth/schemas/admin.schema';
import { CONFIG } from '../src/common/config/constants';
import {
  Role,
  RolesDocument,
} from '../src/role-permission/roles/schemas/roles.schema';
const ARGON2_MEM = 1024; // Reduced memory cost to 1024 KiB (1 MiB)
const SALT_LENGTH = 16;
@Injectable()
export class SeederService {
  private readonly logger = new Logger(SeederService.name);
  constructor(
    @InjectModel(Admin.name) private readonly adminModel: Model<AdminDocument>,
    @InjectModel(Role.name) private readonly roleModel: Model<RolesDocument>,
    @InjectModel(Workspace.name)
    private readonly workspaceModel: Model<WorkspaceDocument>,
    @InjectModel(Project.name)
    private readonly projectModel: Model<ProjectDocument>,
  ) {}
  async seed() {
    await this.seedWorkpsace();
    await this.seedProject();
    await this.seedRoles();
    await this.seedAdmin();
  }

  private async seedWorkpsace() {
    const workspace = await this.workspaceModel.findOne({
      code: 'WRK001',
    });
    if (!workspace) {
      await this.workspaceModel.insertMany([
        {
          name: 'Admin-Workspace',
          description: 'Workspace for development projects',
          code: 'WRK001',
          slug: 'admin-workspace',
          locale: { en: 'English' },
          defaultLocale: 'en',
          sapLandscape: 'SAP-001',
          isdCode: '+91',
          currency: 'USD',
          sponser: 'Unilever',
          isActive: true,
        },
      ]);
      this.logger.log('✅ Workspace inserted successfully.');
    } else {
      this.logger.log('⚠️ Workspace already exist.');
    }
  }

  private async seedProject() {
    const project = await this.projectModel.findOne({
      code: 'PRJ01',
    });
    if (!project) {
      const workspace = await this.workspaceModel.findOne({
        code: 'WRK001',
      });
      await this.projectModel.insertMany([
        {
          name: 'Admin-Project',
          description: 'development projects',
          code: 'PRJ01',
          slug: 'PRJ01',
          locale: { en: 'English' },
          defaultLocale: 'en',
          isActive: true,
          workspace: workspace ? workspace._id : undefined,
        },
      ]);
      this.logger.log('✅ Project inserted successfully.');
    } else {
      this.logger.log('⚠️ Project already exist.');
    }
  }

  //seeder for Role addition
  private async seedRoles() {
    const roleExists = await this.roleModel.findOne({
      roleName: 'Super Admin',
    });
    if (!roleExists) {
      const project = await this.projectModel.findOne({
        code: 'PRJ01',
      });
      await this.roleModel.insertMany([
        {
          roleName: 'Super Admin',
          permissions: Object.keys(CONFIG.MODULES).reduce((acc, key) => {
            acc[CONFIG.MODULES[key].id] = Object.values(CONFIG.ACTIONS);
            return acc;
          }, {}),
          projects: project ? project._id : [],
        },
      ]);
      this.logger.log('✅ Role inserted successfully.');
    } else {
      this.logger.log('⚠️ Role already exist.');
    }
  }

  //seeder for User addition
  private async seedAdmin() {
    const adminExists = await this.adminModel.findOne({
      email: 'super-admin@unilever.com',
    });
    if (!adminExists) {
      const salt = randomBytes(SALT_LENGTH);
      const hashedPassword = await argon2.hash('Admin@1234', {
        salt,
        timeCost: 3,
        memoryCost: ARGON2_MEM,
        parallelism: 1,
      });
      const adminRole = await this.roleModel.findOne({
        roleName: 'Super Admin',
      });
      await this.adminModel.create({
        name: 'Super Admin',
        email: 'super-admin@unilever.com',
        password: hashedPassword,
        roles: adminRole ? [adminRole._id] : [],
        isActive: true,
      });
      this.logger.log('✅ Admin inserted successfully.');
    } else {
      this.logger.log('⚠️ Admin already exists.');
    }
  }
}
