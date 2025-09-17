import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  createUser(data: Prisma.usersCreateInput) {
    return this.prisma.users.create({
      data,
    });
  }

  findUserByEmail(email: string) {
    return this.prisma.users.findUnique({
      where: { email },
    });
  }
}
