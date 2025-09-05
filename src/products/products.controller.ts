import {
  Controller,
  Get,
  Req,
  
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  Res,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import type { Response } from 'express';
import type { FastifyRequest } from 'fastify';
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  /** Create a new product */
@Post()
@HttpCode(HttpStatus.CREATED)
  async create(@Body() createProductDto: CreateProductDto, @Req() req: FastifyRequest) {
    const file = await req.file(); // from fastify-multipart
    let fileObj: Express.Multer.File | undefined;

    if (file) {
      const buffer = await file.toBuffer();
      fileObj = {
        originalname: file.filename,
        mimetype: file.mimetype,
        size: buffer.length,
        buffer,
      } as Express.Multer.File;
    }

  /** Get all products */
  @Get()
  async findAll(@Res() res: Response) {
    try {
      const products = await this.productsService.findAll();
      return res.status(HttpStatus.OK).json({
        status: 'success',
        data: products,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'error',
        message: 'Failed to fetch products',
        error: errorMessage,
        timestamp: new Date().toISOString(),
      });
    }
  }

  /** Get a single product by ID */
  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const product = await this.productsService.findOne(id);
      return res.status(HttpStatus.OK).json({
        status: 'success',
        data: product,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      return res.status(HttpStatus.NOT_FOUND).json({
        status: 'error',
        message: 'Product not found',
        error: errorMessage,
        timestamp: new Date().toISOString(),
      });
    }
  }

  /** Update a product by ID */
  @Patch(':id')
  @UseInterceptors(FileInterceptor('image'))
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @UploadedFile() file: Express.Multer.File,
    @Res() res: Response,
  ) {
    try {
      const product = await this.productsService.update(
        id,
        updateProductDto,
        file,
      );
      return res.status(HttpStatus.OK).json({
        status: 'success',
        message: 'Product updated successfully',
        data: product,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      return res.status(HttpStatus.BAD_REQUEST).json({
        status: 'error',
        message: 'Could not update product',
        error: errorMessage,
        timestamp: new Date().toISOString(),
      });
    }
  }

  /** Delete a product by ID */
  @Delete(':id')
  async remove(@Param('id') id: string, @Res() res: Response) {
    try {
      const product = await this.productsService.remove(id);
      return res.status(HttpStatus.OK).json({
        status: 'success',
        message: 'Product deleted successfully',
        data: product,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      return res.status(HttpStatus.BAD_REQUEST).json({
        status: 'error',
        message: 'Could not delete product',
        error: errorMessage,
        timestamp: new Date().toISOString(),
      });
    }
  }
}
