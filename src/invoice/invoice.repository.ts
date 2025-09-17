import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateInvoiceDetailRequest } from './dtos/create-invoice-detail-request.dto';
import { CreateInvoiceInput } from './dtos/create-invoice-input.dto';

@Injectable()
export class InvoiceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createInvoice(data: CreateInvoiceInput) {
    return await this.prisma.$transaction(async (prisma) => {
      const invoice = await prisma.facturas.create({
        data: {
          cliente: data.cliente,
          fecha: data.fecha,
          total: data.total,
        },
      });

      const invoice_details = await Promise.all(
        data.detalles_factura.map((detalle) =>
          prisma.factura_detalle.create({
            data: {
              factura_id: invoice.id,
              producto: detalle.producto,
              cantidad: detalle.cantidad,
              precio_unitario: detalle.precio_unitario,
              subtotal: detalle.subtotal,
            },
          }),
        ),
      );

      return { ...invoice, detalles_factura: invoice_details };
    });
  }

  findAllInvoices() {
    return this.prisma.facturas.findMany({
      include: { detalles_factura: true },
    });
  }

  findInvoiceById(id: number) {
    return this.prisma.facturas.findUnique({
      where: { id },
      include: { detalles_factura: true },
    });
  }

  deleteInvoice(id: number) {
    return this.prisma.facturas.delete({ where: { id } });
  }

  async addInvoiceDetail(invoiceId: number, data: CreateInvoiceDetailRequest) {
    return await this.prisma.$transaction(async (prisma) => {
      const createdInvoiceDetail = await prisma.factura_detalle.create({
        data: {
          factura_id: invoiceId,
          producto: data.producto,
          cantidad: data.cantidad,
          precio_unitario: data.precio_unitario,
          subtotal: data.cantidad * data.precio_unitario,
        },
      });

      const totalInvoiceAmount = await prisma.factura_detalle.aggregate({
        _sum: {
          subtotal: true,
        },
        where: {
          factura_id: invoiceId,
        },
      });

      const invoiceActualizada = await prisma.facturas.update({
        where: { id: invoiceId },
        data: { total: totalInvoiceAmount._sum.subtotal ?? 0 },
      });
      return {
        ...invoiceActualizada,
        detalle_creado: createdInvoiceDetail,
      };
    });
  }
}
