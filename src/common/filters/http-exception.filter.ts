import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { Prisma } from '@prisma/client';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'An unexpected error occurred';

    // Handle NestJS HttpExceptions
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null &&
        'message' in exceptionResponse
      ) {
        const extractedMessage = (exceptionResponse as { message?: unknown })
          .message;

        if (Array.isArray(extractedMessage)) {
          // e.g. class-validator errors return an array of messages
          message = extractedMessage.join(', ');
        } else if (typeof extractedMessage === 'string') {
          message = extractedMessage;
        }
      }
    }

    // Handle Prisma errors
    else if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      status = HttpStatus.BAD_REQUEST;

      switch (exception.code) {
        case 'P2002': // Unique constraint failed
          message = 'A record with this value already exists.';
          break;
        case 'P2003': // Foreign key constraint failed
          message = 'This record is linked to another and cannot be deleted.';
          break;
        case 'P2025': // Record not found
          message = 'The requested record was not found.';
          break;
        default:
          message = 'A database error occurred.';
      }
    }

    // Log in development
    if (process.env.NODE_ENV !== 'production') {
      console.error('Exception caught:', exception);
    }

    response.status(status).json({
      status: 'error',
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
