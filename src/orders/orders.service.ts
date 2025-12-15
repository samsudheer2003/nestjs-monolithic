import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class OrdersService {
  constructor(private readonly usersService: UsersService) {}

  createOrder(userId: number) {
    const user = this.usersService.findOne(userId);

    if (!user) {
      return { message: 'User not found' };
    }

    return {
      orderId: Date.now(),
      user,
      status: 'CREATED',
    };
  }
}
