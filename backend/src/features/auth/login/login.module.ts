import {Module} from '@nestjs/common';
import { LoginController } from './login.controller.js';
import { LoginService } from './login.service.js';
import {UserModule} from '../../../repositories/user/user.module.js';

@Module({
  imports: [UserModule],
  controllers: [LoginController],
  providers: [LoginService]
})
export class LoginModule {}