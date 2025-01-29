import FastifyHelmet from '@fastify/helmet';
import FastifyMultipart from '@fastify/multipart';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { FilterOption, RangeOption } from 'src/common/dtos/product-dto';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  if (process.env.NODE_ENV === 'production') {
    await app.register(FastifyHelmet as any);
  }

  await app.register(FastifyMultipart);

  const options = new DocumentBuilder()
    .setTitle('Austria DASH APIs')
    .setDescription('Austria DASH API description')
    .setVersion('1.0')
    .addServer('http://localhost:3011/', 'Docker')
    .addServer('http://localhost:3011/', 'Local')
    .addTag('austria-dash-api')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, options, {
    extraModels: [RangeOption, FilterOption],
  });
  SwaggerModule.setup('docs', app, document);

  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  // enabled Cors.
  app.enableCors();

  await app.listen(process.env.PORT, '0.0.0.0');
}
bootstrap();
