import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { PrismaService } from './prisma/prisma.service';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { SalesController } from './sales/sales.controller';
import { SalesService } from './sales/sales.service';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || '77bdfaf018a672f615f36a552cb08284',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [
    AuthController,
    ProductsController, // ✅ ADD THIS
    SalesController, // ✅ ADD THIS
  ],
  providers: [
    PrismaService,
    AuthService,
    ProductsService, // ✅ ADD THIS
    SalesService, // ✅ ADD THIS
  ],
})
export class AppModule {}
