import { Controller, Post, Body, HttpCode , UnauthorizedException} from '@nestjs/common';
import {LoginService} from './login.service.js';
import {loginDto, type LoginDTO} from './login.dto.js';
import { Public, SignInService } from '@nestjs/authentication';

@Public()
@Controller('auth/login')
export class LoginController {
  constructor(private readonly loginService: LoginService,
              private readonly signInService: SignInService) {}
  @Post('')
  @HttpCode(200)
  async login(@Body({schema: loginDto}) body : LoginDTO)
  {
    const user = await this.loginService.verify(body.email, body.password);
    if (!user)
      throw new UnauthorizedException();

    const { session } = await this.signInService.signIn(user.id, {
      method: 'password',
    });

    return ({status: 'ok'});

  }
}