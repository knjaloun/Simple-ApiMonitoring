import {Injectable, ConflictException} from '@nestjs/common';
import {UserRepository} from '../../../repositories/user/user.repository.js';
import * as argon2 from 'argon2';
import {randomUUID} from 'node:crypto';

@Injectable()
export class SignUpService {
 constructor(private readonly userRepository: UserRepository ) {}

  async register(email: string, password: string) : Promise<{status:string}> {
    if (await this.userRepository.findByEmail(email))
      throw new ConflictException();
    const passwordHash = await argon2.hash(password);
    //console.log(passwordHash);
    const uuid = randomUUID();
    await this.userRepository.create({id: uuid, email: email, passwordHash: passwordHash });
    return {
      status: 'ok'
    }
  }
}