import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSaleDto } from './dto/create-sale.dto';

@Injectable()
export class SalesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateSaleDto) {
    // We add configuration to handle Serverless/Neon latency
    return this.prisma.$transaction(
      async (tx) => {
        // 1. Check stock
        const product = await tx.product.findUnique({
          where: { id: dto.productId },
        });

        if (!product) {
          throw new NotFoundException('Product not found');
        }

        // 2. Prevent selling if insufficient
        if (product.stock_quantity < dto.quantity) {
          throw new BadRequestException(
            `Out of Stock! Available: ${product.stock_quantity}, requested: ${dto.quantity}`,
          );
        }

        // 3. Deduct stock using atomic decrement
        await tx.product.update({
          where: { id: dto.productId },
          data: {
            stock_quantity: {
              decrement: dto.quantity,
            },
          },
        });

        // 4. Create the sale
        return tx.sale.create({
          data: {
            productId: dto.productId,
            quantity: dto.quantity,
            totalPrice: product.price * dto.quantity,
          },
        });
      },
      {
        maxWait: 5000, // Wait up to 5s to get a connection from the pool
        timeout: 10000, // Allow up to 10s for the transaction to complete
      },
    );
  }

  async findAll() {
    return this.prisma.sale.findMany({
      include: { product: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
