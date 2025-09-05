import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { PinoLogger } from 'nestjs-pino';
import { rethrowUnknownError } from '../common/errors/handle-error.util';

@Injectable()
export class CloudinaryService {
  constructor(private readonly logger: PinoLogger) {
    this.logger.setContext(CloudinaryService.name);

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    this.logger.info('✅ Cloudinary initialized');
  }

  async uploadImage(
    file: Express.Multer.File,
    folder = 'products',
  ): Promise<UploadApiResponse> {
    this.logger.debug(
      { filename: file.originalname, folder },
      'Uploading image...',
    );

    try {
      return await new Promise<UploadApiResponse>((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder }, (error, result) => {
            if (error) {
              this.logger.error({ error }, '❌ Image upload failed');
              return reject(
                new InternalServerErrorException(
                  'Image upload to Cloudinary failed',
                ),
              );
            }

            if (!result) {
              this.logger.error('❌ Image upload failed: result is undefined');
              return reject(
                new InternalServerErrorException(
                  'Image upload failed, no response',
                ),
              );
            }

            this.logger.info(
              { url: result.secure_url },
              '✅ Image uploaded successfully',
            );
            resolve(result);
          })
          .end(file.buffer);
      });
    } catch (error: unknown) {
      this.logger.error({ error }, '❌ Upload failed with exception');
      rethrowUnknownError(error, 'Image upload failed');
    }
  }

  async deleteImage(publicId: string): Promise<void> {
    this.logger.warn({ publicId }, 'Deleting image...');

    try {
      await new Promise<void>((resolve, reject) => {
        cloudinary.uploader.destroy(publicId, (error, result) => {
          if (error) {
            this.logger.error({ error, publicId }, '❌ Image deletion failed');
            return reject(
              new InternalServerErrorException(
                'Failed to delete image from Cloudinary',
              ),
            );
          }

          this.logger.info(
            { result, publicId },
            '✅ Image deleted successfully',
          );
          resolve();
        });
      });
    } catch (error: unknown) {
      this.logger.error({ error, publicId }, '❌ Delete failed with exception');
      rethrowUnknownError(error, 'Image deletion failed');
    }
  }
}
