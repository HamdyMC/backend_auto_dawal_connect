import { Module } from '@nestjs/common';
import { PaymentTicketController } from './payment-ticket.controller';
import { PaymentTicketService } from './payment-ticket.service';

@Module({
  controllers: [PaymentTicketController],
  providers: [PaymentTicketService]
})
export class PaymentTicketModule {}
