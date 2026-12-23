import {Controller, Post, Body} from '@nestjs/common';
import {signupDto, type SignUpDto} from './sign-up.dto.js';
import { SignUpService } from './sign-up.service.js';
import {Public} from '@nestjs/authentication'
@Public()
@Controller('auth/sign-up')
export class SignUpController {
  constructor(private readonly signUpService: SignUpService) {
  }
  @Post()
  async signUp(@Body({schema: signupDto}) body: SignUpDto)
  {
     return (this.signUpService.register(body.email, body.password));
  }
}