import { InternalServerErrorException } from '@nestjs/common';

/**
 * Safely rethrow unknown errors with proper typing.
 */
export function rethrowUnknownError(
  error: unknown,
  fallbackMsg = 'Unexpected error occurred',
): never {
  if (error instanceof Error) {
    throw error;
  }
  throw new InternalServerErrorException(fallbackMsg);
}
