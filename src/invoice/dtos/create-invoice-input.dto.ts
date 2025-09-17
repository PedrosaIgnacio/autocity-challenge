export class CreateInvoiceInput {
  cliente: string;
  fecha: Date;
  total: number;
  detalles_factura: Array<{
    producto: string;
    cantidad: number;
    precio_unitario: number;
    subtotal: number;
  }>;
}
