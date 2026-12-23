import {Module} from '@nestjs/common';
import { UserModule } from '../../../repositories/user/user.module.js';
import { SessionAuth } from './session-auth.provider.js';

@Module({
  imports: [UserModule],
  providers: [SessionAuth]
})
export class SessionModule {}