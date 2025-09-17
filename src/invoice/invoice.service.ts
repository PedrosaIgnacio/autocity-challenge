import { Injectable, NotFoundException } from '@nestjs/common';
import { InvoiceRepository } from './invoice.repository';
import { CreateInvoiceDetailRequest } from './dtos/create-invoice-detail-request.dto';
import { CreateInvoiceRequest } from './dtos/create-invoice-request.dto';

@Injectable()
export class InvoiceService {
  constructor(private readonly repository: InvoiceRepository) {}

  async createInvoice(createInvoiceRequest: CreateInvoiceRequest) {
    const invoiceDetailsWithSubtotal =
      createInvoiceRequest.detalles_factura.map((detail) => {
        return {
          ...detail,
          subtotal: detail.cantidad * detail.precio_unitario,
        };
      });

    const totalFactura = invoiceDetailsWithSubtotal.reduce(
      (acc, detail) => acc + detail.subtotal,
      0,
    );

    return await this.repository.createInvoice({
      cliente: createInvoiceRequest.cliente,
      fecha: createInvoiceRequest.fecha,
      total: totalFactura,
      detalles_factura: invoiceDetailsWithSubtotal,
    });
  }

  async getInvoices() {
    return this.repository.findAllInvoices();
  }

  async getInvoiceById(id: number) {
    const invoice = await this.repository.findInvoiceById(id);
    if (!invoice) throw new NotFoundException(`Invoice ${id} not found`);
    return invoice;
  }

  async deleteInvoice(id: number) {
    await this.getInvoiceById(id);
    return this.repository.deleteInvoice(id);
  }

  async createInvoiceDetail(
    invoiceId: number,
    createInvoiceDetailRequest: CreateInvoiceDetailRequest,
  ) {
    await this.getInvoiceById(invoiceId);
    return this.repository.addInvoiceDetail(
      invoiceId,
      createInvoiceDetailRequest,
    );
  }
}
