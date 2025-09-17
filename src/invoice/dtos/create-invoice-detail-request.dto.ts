import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateInvoiceDetailRequest {
  @IsString()
  @IsNotEmpty()
  producto: string;

  @IsNumber()
  @Min(1)
  cantidad: number;

  @IsNumber()
  @Min(0)
  precio_unitario: number;
}
