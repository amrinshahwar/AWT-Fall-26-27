
import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserDto } from './dto/user.dto';

@Controller('users')
export class UserController {

  @Post('register')
  register(@Body() user: CreateUserDto) {
    return {
      message: 'User registered successfully',
      fullname: user.fullname,
      email: user.email,
      age: user.age,
      accountType: user.accountType,
    };
  }
}
