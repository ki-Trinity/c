// create-product.dto.ts
import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  slug: string; // must be unique

  @IsString()
  description: string;

  @IsNumber()
  price: number;

  @IsOptional()
  @IsString()
  currency?: string; // default handled in service

  @IsString()
  sellerId: string; // required

  @IsOptional()
  @IsString()
  categoryId?: string; // optional

  // if you want inventory on create
  @IsOptional()
  stock?: number;
}
