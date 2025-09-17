import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

class InvoiceDetailDto {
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

export class CreateInvoiceRequest {
  @IsString()
  @IsNotEmpty()
  cliente: string;

  @IsDate({ message: 'The date must be a valid ISO 8601 date' })
  @Type(() => Date)
  fecha: Date;

  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => InvoiceDetailDto)
  detalles_factura: InvoiceDetailDto[];
}
