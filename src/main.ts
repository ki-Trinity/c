import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from 'nestjs-pino';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useLogger(app.get(Logger));
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that do not have any decorators
      forbidNonWhitelisted: true, // Throw an error if non-whitelisted properties are present
      transform: true, // Automatically transform payloads to be objects typed according to their DTO classes
    }),
  ); // Enable validation for all incoming requests
  app.useGlobalFilters(new AllExceptionsFilter()); // Apply global exception filter

  const port = process.env.PORT ? Number(process.env.PORT) : 4000; // default to 4000
  await app.listen(port);
  console.log(`Backend is running on http://localhost:${port}`);
}

bootstrap();
