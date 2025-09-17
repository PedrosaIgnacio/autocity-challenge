import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Body,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { CreateInvoiceRequest } from './dtos/create-invoice-request.dto';
import { CreateInvoiceDetailRequest } from './dtos/create-invoice-detail-request.dto';

@Controller('facturas')
export class InvoiceController {
  constructor(private readonly service: InvoiceService) {}

  @UseGuards(AuthGuard)
  @Post()
  createInvoice(@Body() createInvoiceRequest: CreateInvoiceRequest) {
    return this.service.createInvoice(createInvoiceRequest);
  }

  @UseGuards(AuthGuard)
  @Get()
  getInvoices() {
    return this.service.getInvoices();
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  getInvoiceById(@Param('id', ParseIntPipe) id: number) {
    return this.service.getInvoiceById(id);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  deleteInvoice(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteInvoice(id);
  }

  @UseGuards(AuthGuard)
  @Post(':id/detalle')
  createInvoiceDetail(
    @Param('id', ParseIntPipe) id: number,
    @Body() createInvoiceDetailRequest: CreateInvoiceDetailRequest,
  ) {
    return this.service.createInvoiceDetail(id, createInvoiceDetailRequest);
  }
}
