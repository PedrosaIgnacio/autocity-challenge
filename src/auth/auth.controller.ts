import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginRequest } from './dtos/login-request.dto';
import { UserRegisterRequest } from './dtos/user-register-request.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() loginRequest: LoginRequest) {
    return this.authService.login(loginRequest);
  }

  @Post('register')
  userRegister(@Body() userRegisterRequest: UserRegisterRequest) {
    return this.authService.register(userRegisterRequest);
  }
}
