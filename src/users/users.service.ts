import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  constructor(private readonly repository: UsersRepository) {}

  getUserByEmail(email: string) {
    return this.repository.findUserByEmail(email);
  }

  createUser(user: { email: string; name: string; password: string }) {
    return this.repository.createUser(user);
  }
}
