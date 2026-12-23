import {Injectable} from '@nestjs/common';
import {UserRepository} from '../../../repositories/user/user.repository.js';
import * as argon2 from 'argon2';
import type {User} from '../../../repositories/user/user.shema.js'

@Injectable()
export class LoginService {
  constructor(private readonly userRepository: UserRepository) {}

  async verify(email: string, password: string): Promise<User | null> {
    const found = await this.userRepository.findCredentials(email);
    if (!found)
      return null;
    const valid = await argon2.verify(found.passwordHash, password);
    if (!valid)
     return null;
    return (found.user);
  }
}