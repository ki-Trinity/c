import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PinoLogger } from 'nestjs-pino';
import { handlePrismaError } from 'src/common/errors/prisma-errors.util';
@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(ProductsService.name);
  }

  async create(dto: CreateProductDto, file?: Express.Multer.File) {
    this.logger.info({ dto }, 'Creating product...');

    try {
      let imageUrl: string | null = null;

      if (file) {
        this.logger.debug('Uploading image to Cloudinary...');
        const uploaded = await this.cloudinaryService.uploadImage(file);
        imageUrl = uploaded.secure_url;
        this.logger.info({ imageUrl }, 'Image uploaded successfully');
      }

      const product = await this.prisma.product.create({
        data: { ...dto, mediaUrl: imageUrl },
      });

      this.logger.info({ productId: product.id }, 'Product created');
      return product;
    } catch (error: unknown) {
      this.logger.error({ error }, 'Error while creating product');
      handlePrismaError(error); // ✅ centralized error handler
    }
  }

  async findAll() {
    this.logger.debug('Fetching all products...');
    const products = await this.prisma.product.findMany();
    this.logger.info({ count: products.length }, 'Products fetched');
    return products;
  }

  async findOne(id: string) {
    this.logger.debug({ id }, 'Fetching product...');
    const product = await this.prisma.product.findUnique({ where: { id } });

    if (!product) {
      this.logger.warn({ id }, 'Product not found');
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    this.logger.info({ id }, 'Product found');
    return product;
  }

  async update(id: string, dto: UpdateProductDto, file?: Express.Multer.File) {
    this.logger.info({ id, dto }, 'Updating product...');
    await this.findOne(id);

    try {
      let imageUrl: string | null = null;
      if (file) {
        this.logger.debug('Uploading new image to Cloudinary...');
        const uploaded = await this.cloudinaryService.uploadImage(file);
        imageUrl = uploaded.secure_url;
        this.logger.info({ imageUrl }, 'New image uploaded');
      }

      const updatedProduct = await this.prisma.product.update({
        where: { id },
        data: {
          ...dto,
          ...(imageUrl && { mediaUrl: imageUrl }),
        },
      });

      this.logger.info({ id }, 'Product updated');
      return updatedProduct;
    } catch (error: unknown) {
      this.logger.error({ id, error }, 'Failed to update product');
      handlePrismaError(error); // ✅ safe handling
    }
  }

  async remove(id: string) {
    this.logger.warn({ id }, 'Deleting product...');
    await this.findOne(id);

    try {
      const deletedProduct = await this.prisma.product.delete({
        where: { id },
      });
      this.logger.info({ id }, 'Product deleted');
      return deletedProduct;
    } catch (error: unknown) {
      this.logger.error({ id, error }, 'Failed to delete product');
      handlePrismaError(error); // ✅ safe handling
    }
  }
}
