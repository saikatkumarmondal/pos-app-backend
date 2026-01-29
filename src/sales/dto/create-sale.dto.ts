import { IsString, IsInt, IsPositive } from 'class-validator';

export class CreateSaleDto {
  @IsString()
  productId: string;

  @IsInt()
  @IsPositive()
  quantity: number;
}
