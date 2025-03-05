// import { Logger } from '@nestjs/common';
// import { NestFactory } from '@nestjs/core';
// import { SeederModule } from './seeder.module';
// import { SeederService } from './seeder.service';

// async function bootstrap() {
//   const app = await NestFactory.createApplicationContext(SeederModule);
//   const seederService = app.get(SeederService);

//   try {
//     await seederService.seed();
//     Logger.log('🎉 Seeding completed successfully.');
//   } catch (error) {
//     Logger.error('❌ Seeding failed:', error);
//   } finally {
//     await app.close();
//   }
// }

// bootstrap();
