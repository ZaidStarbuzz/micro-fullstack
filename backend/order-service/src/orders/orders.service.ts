import {
  Injectable,
  NotFoundException,
  Logger,
  BadRequestException,
} from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import {
  Order,
  OrderStatus,
  OrderItem,
  OrderWithProducts,
  OrderItemWithProduct,
} from './interfaces/order.interface';
import { ProductClient } from './clients/product.client';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);
  private orders: Order[] = [];

  constructor(private readonly productClient: ProductClient) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const { items, customerName, customerEmail, shippingAddress, notes } = createOrderDto;

    // Validate and fetch all products concurrently
    const productFetchPromises = items.map((item) =>
      this.productClient.getProductById(item.productId),
    );

    const products = await Promise.all(productFetchPromises);

    // Validate stock availability
    for (let i = 0; i < items.length; i++) {
      const product = products[i];
      const item = items[i];

      if (!product.isActive) {
        throw new BadRequestException(
          `Product "${product.name}" is not available for purchase`,
        );
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Insufficient stock for "${product.name}". Available: ${product.stock}, Requested: ${item.quantity}`,
        );
      }
    }

    // Build order items with pricing
    const orderItems: OrderItem[] = items.map((item, index) => {
      const product = products[index];
      const unitPrice = product.price;
      const subtotal = parseFloat((unitPrice * item.quantity).toFixed(2));

      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice,
        subtotal,
      };
    });

    // Calculate total
    const totalAmount = parseFloat(
      orderItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2),
    );

    const newOrder: Order = {
      id: uuidv4(),
      customerName,
      customerEmail,
      shippingAddress,
      items: orderItems,
      totalAmount,
      status: OrderStatus.PENDING,
      notes,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.orders.push(newOrder);
    this.logger.log(
      `Created order ${newOrder.id} for customer ${customerEmail} — Total: $${totalAmount}`,
    );
    return newOrder;
  }

  async findAll(): Promise<Order[]> {
    return this.orders;
  }

  async findOne(id: string): Promise<Order> {
    const order = this.orders.find((o) => o.id === id);
    if (!order) {
      throw new NotFoundException(`Order with ID "${id}" not found`);
    }
    return order;
  }

  async findOneWithProducts(id: string): Promise<OrderWithProducts> {
    const order = await this.findOne(id);
    const productIds = order.items.map((item) => item.productId);
    const products = await this.productClient.getProductsByIds(productIds);

    const productMap = new Map(products.map((p) => [p.id, p]));

    const itemsWithDetails: OrderItemWithProduct[] = order.items.map((item) => {
      const product = productMap.get(item.productId);
      return {
        ...item,
        product: product
          ? {
              id: product.id,
              name: product.name,
              description: product.description,
              sku: product.sku,
              category: product.category,
              imageUrl: product.imageUrl,
              isActive: product.isActive,
            }
          : null,
      };
    });

    return {
      ...order,
      itemsWithDetails,
    };
  }

  async findAllWithProducts(): Promise<OrderWithProducts[]> {
    const orderWithProductsPromises = this.orders.map((order) =>
      this.findOneWithProducts(order.id),
    );
    return Promise.all(orderWithProductsPromises);
  }

  async updateStatus(id: string, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const index = this.orders.findIndex((o) => o.id === id);
    if (index === -1) {
      throw new NotFoundException(`Order with ID "${id}" not found`);
    }

    this.orders[index] = {
      ...this.orders[index],
      ...updateOrderDto,
      updatedAt: new Date(),
    };

    this.logger.log(`Updated order ${id} status to ${updateOrderDto.status}`);
    return this.orders[index];
  }

  async remove(id: string): Promise<void> {
    const index = this.orders.findIndex((o) => o.id === id);
    if (index === -1) {
      throw new NotFoundException(`Order with ID "${id}" not found`);
    }
    this.orders.splice(index, 1);
    this.logger.log(`Deleted order: ${id}`);
  }
}
