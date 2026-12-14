import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import * as express from 'express';
import { join } from 'path';

async function bootstrap() {
  const configService = new ConfigService();
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.use('/uploads', express.static(join(process.cwd(), 'upload')))

  app.enableCors({
    origin: process.env.CLIENT_URL,
    credentials: true
  });

  const PORT = configService.getOrThrow('PORT') ?? 3000;
  await app.listen(PORT);

  console.log(`Сервер запущен на порту: ${PORT}`);
}
bootstrap();
