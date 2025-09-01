import { BadRequestException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

/**
 * Handle and rethrow Prisma errors with user-friendly messages.
 */
export function handlePrismaError(error: unknown): never {
  // Known Prisma error
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    const code = error.code ?? 'UNKNOWN_CODE';
    const message = error.message ?? 'No additional message';

    switch (code) {
      case 'P2002': // Unique constraint
        throw new BadRequestException(
          `Duplicate entry: ${(error.meta?.target as string[])?.join(', ')}`,
        );
      case 'P2003': // Foreign key constraint
        throw new BadRequestException(
          `Foreign key constraint failed on field: ${String(
            error.meta?.field_name,
          )}`,
        );
      default:
        throw new BadRequestException(`Database error: ${code} - ${message}`);
    }
  }

  // Prisma validation error
  if (error instanceof Prisma.PrismaClientValidationError) {
    throw new BadRequestException(`Validation failed: ${error.message}`);
  }

  // Generic JS Error
  if (error instanceof Error) {
    throw new BadRequestException(error.message);
  }

  // Fallback
  throw new BadRequestException('An unexpected database error occurred');
}
