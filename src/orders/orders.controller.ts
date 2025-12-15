import { Controller, Post, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post(':userId')
  createOrder(@Param('userId') userId: string) {
    return this.ordersService.createOrder(Number(userId));
  }
}
