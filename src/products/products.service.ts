import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { DebugService } from '../debugging/debug.service';
@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
    private readonly debug: DebugService,
  ) {}

  async create(dto: CreateProductDto, file?: Express.Multer.File) {
    this.debug.log('Creating product with DTO:', dto);

    let imageUrl: string | null = null;
    if (file) {
      this.debug.log('Uploading image to Cloudinary...');
      const uploaded = await this.cloudinaryService.uploadImage(file);
      imageUrl = uploaded.secure_url;
      this.debug.log('Image uploaded:', imageUrl);
    }

    const product = await this.prisma.product.create({
      data: {
        name: dto.name,
        slug: dto.slug, // ensure slug is unique/validated
        description: dto.description,
        price: dto.price,
        currency: dto.currency ?? 'KES',
        sellerId: dto.sellerId,
        categoryId: dto.categoryId,
        mediaUrl: imageUrl,
      },
    });

    this.debug.log('Product created in DB:', product);
    return product;
  }

  async findAll() {
    this.debug.log('Fetching all products...');
    const products = await this.prisma.product.findMany({
      include: { category: true, seller: true },
    });
    this.debug.log(`Found ${products.length} products`);
    return products;
  }

  async findOne(id: string) {
    this.debug.log(`Fetching product with ID: ${id}`);
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { category: true, seller: true },
    });

    if (!product) {
      this.debug.warn(`Product with ID ${id} not found`);
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    this.debug.log('Product found:', product);
    return product;
  }

  async update(id: string, dto: UpdateProductDto, file?: Express.Multer.File) {
    this.debug.log(`Updating product with ID: ${id}`, dto);
    await this.findOne(id); // ensure product exists

    let imageUrl: string | null = null;
    if (file) {
      this.debug.log('Uploading new image to Cloudinary...');
      const uploaded = await this.cloudinaryService.uploadImage(file);
      imageUrl = uploaded.secure_url;
      this.debug.log('New image uploaded:', imageUrl);
    }

    const updatedProduct = await this.prisma.product.update({
      where: { id },
      data: {
        ...dto,
        ...(imageUrl && { mediaUrl: imageUrl }),
      },
    });

    this.debug.log('Product updated:', updatedProduct);
    return updatedProduct;
  }

  async remove(id: string) {
    this.debug.log(`Removing product with ID: ${id}`);
    await this.findOne(id); // ensure exists
    const deletedProduct = await this.prisma.product.delete({ where: { id } });
    this.debug.log('Product deleted:', deletedProduct);
    return deletedProduct;
  }
}
