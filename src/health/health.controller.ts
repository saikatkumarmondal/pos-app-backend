import {
  Controller,
  Get,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Controller('health')
export class HealthController {
  private readonly logger = new Logger(HealthController.name);

  constructor(private prisma: PrismaService) {}

  @Get()
  async check() {
    try {
      // Validates the connection to Neon
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        database: 'Neon',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.stack : 'Unknown error';

      this.logger.error('Health check failed', errorMessage);

      throw new InternalServerErrorException({
        status: 'error',
        message: 'Database connection failed',
      });
    }
  }
}
