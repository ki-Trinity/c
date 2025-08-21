import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async create(dto: CreateProductDto, file?: Express.Multer.File) {
    const imageUrl = file
      ? (await this.cloudinaryService.uploadImage(file)).secure_url
      : null;

    return this.prisma.product.create({
      data: {
        name: dto.name,
        slug: dto.slug, // ensure slug is generated or validated
        description: dto.description,
        price: dto.price,
        currency: dto.currency ?? 'KES',
        sellerId: dto.sellerId,
        categoryId: dto.categoryId,
        mediaUrl: imageUrl,
        // Example: if you want inventory
        // inventory: dto.stock ? { create: { quantity: dto.stock } } : undefined,
      },
    });
  }

  async findAll() {
    return this.prisma.product.findMany({
      include: {
        category: true,
        seller: true,
        // inventory: true,
      },
    });
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        seller: true,
        // inventory: true,
      },
    });

    if (!product)
      throw new NotFoundException(`Product with ID ${id} not found`);
    return product;
  }

  async update(id: string, dto: UpdateProductDto, file?: Express.Multer.File) {
    // ensure product exists
    await this.findOne(id);

    const imageUrl = file
      ? (await this.cloudinaryService.uploadImage(file)).secure_url
      : null;

    return this.prisma.product.update({
      where: { id },
      data: {
        ...dto,
        ...(imageUrl && { mediaUrl: imageUrl }),
      },
    });
  }

  async remove(id: string) {
    // ensure product exists
    await this.findOne(id);
    return this.prisma.product.delete({ where: { id } });
  }
}
