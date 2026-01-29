import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { SalesService } from './sales.service';
import { CreateSaleDto } from './dto/create-sale.dto';

interface AuthRequest {
  user: {
    sub: string;
    email: string;
    role: string;
    iat: number;
    exp: number;
  };
}

@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @UseGuards(AuthGuard)
  @Post()
  create(@Body() createSaleDto: CreateSaleDto, @Request() req: AuthRequest) {
    // userId = req.user.sub - You can use this later to track which user made the sale
    return this.salesService.create(createSaleDto);
  }

  @UseGuards(AuthGuard)
  @Get()
  findAll() {
    return this.salesService.findAll();
  }
}
