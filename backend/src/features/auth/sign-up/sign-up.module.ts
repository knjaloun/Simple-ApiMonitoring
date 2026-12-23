import {Module} from '@nestjs/common';
import {UserModule} from '../../../repositories/user/user.module.js';
import { SignUpController } from './sign-up.controller.js';
import { SignUpService } from './sign-up.service.js';

@Module({
  imports: [UserModule],
  controllers: [SignUpController],
  providers: [SignUpService],
})
export class SignUpModule {}