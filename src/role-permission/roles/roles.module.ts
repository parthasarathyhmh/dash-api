import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { authRepository } from 'src/auth/auth.repository';
import { AuthService } from 'src/auth/auth.service';
import { Admin, AdminSchema } from 'src/auth/schemas/admin.schema';
import { RecaptchaService } from 'src/recaptcha/recaptcha.service';
import { Modules, ModulesSchema } from '../modules/schemas/modules.schema';
import { RolesController } from './roles.controller';
import { roleRepository } from './roles.respository';
import { RolesService } from './roles.service';
import { Role, RoleSchema } from './schemas/roles.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Admin.name, schema: AdminSchema },
      { name: Role.name, schema: RoleSchema },
      { name: Modules.name, schema: ModulesSchema },
    ]),
  ],
  controllers: [RolesController],
  providers: [
    RolesService,
    AuthService,
    authRepository,
    roleRepository,
    RecaptchaService,
  ],
  exports: [RolesService],
})
export class RolesModule {}
