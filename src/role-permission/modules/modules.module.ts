import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RolesModule } from '../roles/roles.module';
import { ModulesController } from './modules.controller';
import { ModulesService } from './modules.service';
import { Modules, ModulesSchema } from './schemas/modules.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Modules.name,
        schema: ModulesSchema,
      },
    ]),
    RolesModule,
  ],
  controllers: [ModulesController],
  providers: [ModulesService],
})
export class ModulesModule {}
