import {Module} from '@nestjs/common';
import {SignUpModule} from './sign-up/sign-up.module.js';
import {SessionModule} from './session/session.module.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { LoginModule } from './login/login.module.js';

@Module({
  imports: [
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d', // signed out after 14 days, however active
        idleTtl: '3d', // or after 3 days without a request
      },
    }),
    SignUpModule,
    LoginModule,
    SessionModule,
  ],
})
export class AuthModule {}