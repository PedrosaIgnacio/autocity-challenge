import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtHelperService } from 'src/common/jwt/jwt.service';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcryptjs';
import { TokenPayload } from 'src/common/interfaces/token-payload';
import { LoginRequest } from './dtos/login-request.dto';
import { UserRegisterRequest } from './dtos/user-register-request.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtServiceHelperService: JwtHelperService,
  ) {}
  async login(loginRequest: LoginRequest) {
    const user = await this.usersService.getUserByEmail(loginRequest.email);
    if (!user) throw new NotFoundException();

    const passwordMatch = await bcrypt.compare(
      loginRequest.password,
      user.password,
    );

    if (!passwordMatch) throw new UnauthorizedException('Invalid credentials');

    const payload: TokenPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
    };
    const { password, ...rest } = user;

    const token = await this.jwtServiceHelperService.generateToken(payload);
    const response = { token, user: rest };
    return response;
  }

  async register(userRegisterRequest: UserRegisterRequest) {
    try {
      const existingUser = await this.usersService.getUserByEmail(
        userRegisterRequest.email,
      );
      if (existingUser) throw new NotFoundException('User already exists');

      const hashedPassword = await bcrypt.hash(
        userRegisterRequest.password,
        10,
      );
      if (!hashedPassword)
        throw new InternalServerErrorException('User could not be created');

      const createdUser = await this.usersService.createUser({
        email: userRegisterRequest.email,
        password: hashedPassword,
        name: userRegisterRequest.name,
      });

      if (!createdUser)
        throw new InternalServerErrorException('User could not be created');

      const { password, ...rest } = createdUser;
      const token = await this.jwtServiceHelperService.generateToken({
        email: rest.email,
        sub: rest.id,
        name: rest.name,
      });

      const response = { ...rest, token };
      return response;
    } catch (error) {
      throw new InternalServerErrorException('Internal server error');
    }
  }
}
