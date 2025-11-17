import { Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserControler {
  @Get()
  getUser() {
    const userService = new UserService();
    userService.getAllUsers();
  }
  @Post()
  createUser() {
    return 'A new user has been created';
  }
}
