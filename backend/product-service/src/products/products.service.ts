import {
  Injectable,
  NotFoundException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductDto } from './dto/query-product.dto';
import { Product, PaginatedProducts } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);
  private products: Product[] = [];

  constructor() {
    this.seedProducts();
  }

  private seedProducts(): void {
    const seedData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>[] = [
      {
        name: 'MacBook Pro 14"',
        description: 'Apple MacBook Pro with M3 chip, 16GB RAM, 512GB SSD',
        price: 1999.99,
        stock: 25,
        category: 'Electronics',
        sku: 'MBP-14-M3-2024',
        imageUrl: 'https://example.com/macbook.jpg',
        isActive: true,
      },
      {
        name: 'Sony WH-1000XM5',
        description: 'Industry-leading noise cancelling wireless headphones',
        price: 349.99,
        stock: 60,
        category: 'Audio',
        sku: 'SONY-WH1000XM5',
        imageUrl: 'https://example.com/sony.jpg',
        isActive: true,
      },
      {
        name: 'Samsung 4K Monitor 27"',
        description: '4K UHD IPS panel monitor with USB-C connectivity',
        price: 449.99,
        stock: 35,
        category: 'Monitors',
        sku: 'SAM-27-4K-IPS',
        imageUrl: 'https://example.com/samsung.jpg',
        isActive: true,
      },
    ];

    this.products = seedData.map((item) => ({
      ...item,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    this.logger.log(`Seeded ${this.products.length} products`);
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const existingProduct = this.products.find(
      (p) => p.sku === createProductDto.sku,
    );

    if (existingProduct) {
      throw new ConflictException(
        `Product with SKU "${createProductDto.sku}" already exists`,
      );
    }

    const newProduct: Product = {
      id: uuidv4(),
      ...createProductDto,
      isActive: createProductDto.isActive ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.products.push(newProduct);
    this.logger.log(`Created product: ${newProduct.id}`);
    return newProduct;
  }

  async findAll(query: QueryProductDto): Promise<PaginatedProducts> {
    let filtered = [...this.products];

    if (query.category) {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === query.category.toLowerCase(),
      );
    }

    if (query.search) {
      const searchLower = query.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower),
      );
    }

    if (query.isActive !== undefined) {
      filtered = filtered.filter((p) => p.isActive === query.isActive);
    }

    const total = filtered.length;
    const page = query.page || 1;
    const limit = query.limit || 10;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const data = filtered.slice(startIndex, startIndex + limit);

    return { data, total, page, limit, totalPages };
  }

  async findOne(id: string): Promise<Product> {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }

    if (
      updateProductDto.sku &&
      updateProductDto.sku !== this.products[index].sku
    ) {
      const skuExists = this.products.some(
        (p) => p.sku === updateProductDto.sku && p.id !== id,
      );
      if (skuExists) {
        throw new ConflictException(
          `Product with SKU "${updateProductDto.sku}" already exists`,
        );
      }
    }

    this.products[index] = {
      ...this.products[index],
      ...updateProductDto,
      updatedAt: new Date(),
    };

    this.logger.log(`Updated product: ${id}`);
    return this.products[index];
  }

  async remove(id: string): Promise<void> {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }
    this.products.splice(index, 1);
    this.logger.log(`Deleted product: ${id}`);
  }

  async findByIds(ids: string[]): Promise<Product[]> {
    return this.products.filter((p) => ids.includes(p.id));
  }
}
