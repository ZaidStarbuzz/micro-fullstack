import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsArray,
  ValidateNested,
  IsUUID,
  IsNumber,
  IsPositive,
  IsOptional,
  MinLength,
  ArrayMinSize,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class OrderItemDto {
  @ApiProperty({ example: 'uuid-here', description: 'Product ID (UUID)' })
  @IsUUID()
  productId: string;

  @ApiProperty({ example: 2, description: 'Quantity to order' })
  @IsNumber()
  @IsPositive()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @ApiProperty({ example: 'John Doe', description: 'Customer full name' })
  @IsString()
  @MinLength(2)
  customerName: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Customer email address',
  })
  @IsEmail()
  customerEmail: string;

  @ApiProperty({
    example: '123 Main St, New York, NY 10001',
    description: 'Shipping address',
  })
  @IsString()
  @MinLength(10)
  shippingAddress: string;

  @ApiProperty({
    type: [OrderItemDto],
    description: 'Array of products to order',
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ApiPropertyOptional({
    example: 'Please leave at the door',
    description: 'Optional order notes',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
