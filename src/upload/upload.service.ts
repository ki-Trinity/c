import { Injectable, BadRequestException } from '@nestjs/common';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { PinoLogger } from 'nestjs-pino';
import { rethrowUnknownError } from '../common/errors/handle-error.util';

@Injectable()
export class UploadService {
  private readonly allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
  private readonly maxFileSize = 5 * 1024 * 1024; // 5 MB

  constructor(
    private readonly cloudinaryService: CloudinaryService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(UploadService.name);
  }

  async uploadFile(file: Express.Multer.File) {
    this.logger.debug({ filename: file.originalname }, 'Uploading file...');

    // ✅ File type validation
    if (!this.allowedMimeTypes.includes(file.mimetype)) {
      this.logger.warn(
        { filename: file.originalname, mimetype: file.mimetype },
        '❌ Invalid file type',
      );
      throw new BadRequestException(
        `Invalid file type. Allowed: ${this.allowedMimeTypes.join(', ')}`,
      );
    }

    // ✅ File size validation
    if (file.size > this.maxFileSize) {
      this.logger.warn(
        { filename: file.originalname, size: file.size },
        '❌ File too large',
      );
      throw new BadRequestException(
        `File too large. Maximum allowed size is ${this.maxFileSize / 1024 / 1024}MB`,
      );
    }

    try {
      const result = await this.cloudinaryService.uploadImage(file);
      this.logger.info({ url: result.secure_url }, '✅ File uploaded');
      return { url: result.secure_url, publicId: result.public_id };
    } catch (error: unknown) {
      this.logger.error({ error }, '❌ Upload service failed');
      rethrowUnknownError(error, 'File upload failed');
    }
  }
}
