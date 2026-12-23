import {Controller, Get} from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import {type User} from '../../repositories/user/user.shema.js'

@Controller('/profile')
export class ProfileController {
  @Get ('/me')
  async me(@CurrentUser() currentUser : User)
  {
      return {status: 'ok', message: 'welcome back'};
  }
}