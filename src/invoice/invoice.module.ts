import { Module } from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { InvoiceController } from './invoice.controller';
import { InvoiceRepository } from './invoice.repository';
import { PrismaService } from 'src/prisma.service';

@Module({
  providers: [InvoiceService, InvoiceRepository, PrismaService],
  controllers: [InvoiceController],
})
export class InvoiceModule {}
