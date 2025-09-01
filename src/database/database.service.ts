import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class DatabaseService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(DatabaseService.name);

  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('✅ Database connected successfully');
    } catch (error: unknown) {
      if (error instanceof Error) {
        this.logger.error('❌ Failed to connect to database', error.stack);
      } else {
        this.logger.error('❌ Failed to connect to database', String(error));
      }

      // Rethrow with a clearer NestJS-friendly error
      throw new Error(
        'Unable to connect to the database. Please try again later.',
      );
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('⚡ Database connection closed');
  }
}
