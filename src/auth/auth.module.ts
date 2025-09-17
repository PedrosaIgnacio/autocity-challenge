import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaService } from 'src/prisma.service';
import { JwtHelperService } from 'src/common/jwt/jwt.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService, PrismaService, JwtHelperService],
  imports: [UsersModule],
})
export class AuthModule {}
