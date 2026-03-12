import { Injectable, Logger, ServiceUnavailableException, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import { ProductData, ProductServiceResponse } from '../interfaces/order.interface';

@Injectable()
export class ProductClient {
  private readonly logger = new Logger(ProductClient.name);
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>(
      'PRODUCT_SERVICE_URL',
      'http://localhost:3001/api/v1',
    );
  }

  async getProductById(productId: string): Promise<ProductData> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<ProductServiceResponse>(
          `${this.baseUrl}/products/${productId}`,
        ),
      );
      return response.data.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      if (axiosError.response?.status === 404) {
        throw new NotFoundException(
          `Product with ID "${productId}" not found in Product Service`,
        );
      }
      this.logger.error(
        `Failed to fetch product ${productId}: ${axiosError.message}`,
      );
      throw new ServiceUnavailableException(
        'Product Service is currently unavailable. Please try again later.',
      );
    }
  }

  async getProductsByIds(productIds: string[]): Promise<ProductData[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<{ success: boolean; data: ProductData[] }>(
          `${this.baseUrl}/products/batch`,
          { ids: productIds },
        ),
      );
      return response.data.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      this.logger.error(
        `Failed to fetch products batch: ${axiosError.message}`,
      );
      throw new ServiceUnavailableException(
        'Product Service is currently unavailable. Please try again later.',
      );
    }
  }
}
