import {
  Controller,
  Post,
  Body,
  UploadedFile,
  UseInterceptors,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import type { Response } from 'express'; // <- use type-only import

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('image'))
  async create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFile() file: Express.Multer.File,
    @Res() res: Response, // type is fine now
  ) {
    try {
      const product = await this.productsService.create(createProductDto, file);
      return res.status(HttpStatus.OK).json({
        status: 'success',
        message: 'Product added successfully and image uploaded',
        data: product,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      return res.status(HttpStatus.BAD_REQUEST).json({
        status: 'error',
        message: 'Failed to add product',
        error: errorMessage,
      });
    }
  }
}
