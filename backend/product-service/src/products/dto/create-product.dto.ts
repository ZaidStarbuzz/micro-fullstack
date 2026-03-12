import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsPositive,
  IsOptional,
  IsBoolean,
  IsUrl,
  MinLength,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'MacBook Pro 14"', description: 'Product name' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @ApiProperty({
    example: 'Apple MacBook Pro with M3 chip',
    description: 'Product description',
  })
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  description: string;

  @ApiProperty({ example: 1999.99, description: 'Product price in USD' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  price: number;

  @ApiProperty({ example: 50, description: 'Available stock quantity' })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 'Electronics', description: 'Product category' })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  category: string;

  @ApiProperty({ example: 'MBP-14-M3-2024', description: 'Stock Keeping Unit' })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  sku: string;

  @ApiPropertyOptional({
    example: 'https://example.com/macbook.jpg',
    description: 'Product image URL',
  })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether product is active',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
