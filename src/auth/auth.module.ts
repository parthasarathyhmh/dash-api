import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginationService } from 'src/common/paginator/paginator.service';
import { RecaptchaService } from 'src/recaptcha/recaptcha.service';
import { RolesModule } from 'src/role-permission/roles/roles.module';
import {
  Role,
  RoleSchema,
} from 'src/role-permission/roles/schemas/roles.schema';
import { AuthController } from './auth.controller';
import { authRepository } from './auth.repository';
import { AuthService } from './auth.service';
import { Admin, AdminSchema } from './schemas/admin.schema';

@Module({
  imports: [
    JwtModule.register({
      global: true,
    }),
    MongooseModule.forFeature([
      { name: Admin.name, schema: AdminSchema },
      { name: Role.name, schema: RoleSchema },
    ]),
    RolesModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, authRepository, RecaptchaService, PaginationService],
  exports: [AuthService],
})
export class AuthModule {}
