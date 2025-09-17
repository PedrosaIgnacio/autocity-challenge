import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TokenPayload } from 'src/common/interfaces/token-payload';

@Injectable()
export class JwtHelperService {
  constructor(private jwtService: JwtService) {}

  async generateToken(payload: TokenPayload) {
    const token = await this.jwtService.signAsync(payload);
    return token;
  }
}
