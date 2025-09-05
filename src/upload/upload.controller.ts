import { Controller, Post, Req, BadRequestException } from '@nestjs/common';
import type { FastifyRequest } from 'fastify';
import { UploadService } from './upload.service';
import { PinoLogger } from 'nestjs-pino';

@Controller('upload')
export class UploadController {
  constructor(
    private readonly uploadService: UploadService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(UploadController.name);
  }

  @Post()
  async uploadFile(@Req() req: FastifyRequest) {
    const file = await req.file(); // from fastify-multipart

    if (!file) {
      this.logger.warn('No file received in request');
      throw new BadRequestException('No file provided');
    }

    const buffer = await file.toBuffer();

    this.logger.debug(
      { filename: file.filename, mimetype: file.mimetype, size: buffer.length },
      'Received file for upload',
    );

    const result = await this.uploadService.uploadFile({
      originalname: file.filename,
      mimetype: file.mimetype,
      size: buffer.length,
      buffer,
    } as Express.Multer.File); // 👈 still works because service expects this type

    this.logger.info(
      { url: result.url, publicId: result.publicId },
      'File uploaded successfully',
    );

    return {
      status: 'success',
      message: 'File uploaded successfully',
      data: result,
    };
  }
}
