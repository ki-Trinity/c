import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsString({ message: 'Name must be a string' })
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsString({ message: 'Slug must be a string' })
  @IsNotEmpty({ message: 'Slug is required' })
  slug: string; // should be unique – ensure uniqueness in service or Prisma constraint

  @IsString({ message: 'Description must be a string' })
  @IsNotEmpty({ message: 'Description is required' })
  description?: string;

  @IsNumber()
  @Type(() => Number) // ensures "123" from request body is cast to number
  @Min(0, { message: 'Price must be at least 0' })
  price: number;

  @IsString({ message: 'Currency must be a string' })
  @IsOptional({ message: 'Currency is optional' })
  currency?: string = 'KES'; // default fallback
}
