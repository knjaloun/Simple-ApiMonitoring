import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Delete,
  HttpCode,
} from '@nestjs/common';
import {MonitorsService} from './monitors.service.js';
import {registerMonitorsDto, type RegisterMonitorsDTO, type MonitorsDTO} from './monitors.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import type { User } from '../../repositories/user/user.shema.js';


@Controller('/monitors')
export class MonitorsController {
  constructor(private readonly monitorsService: MonitorsService) {}
  @Post()
  async create(
    @CurrentUser() currentUser: User,
    @Body({ schema: registerMonitorsDto }) body: RegisterMonitorsDTO,
  ) {
      await this.monitorsService.register(body, currentUser.id);
      return ({status: 'ok'});
  }
  @Get()
  async getMonitors(@CurrentUser() currentUser : User) : Promise<MonitorsDTO[]> {
    const monitors = await this.monitorsService.getAll(currentUser.id);
    return (monitors);
  }
  @Get('/:id')
  async getOne(@Param('id') id:string ) : Promise<MonitorsDTO>
  {
    const monitor = await this.monitorsService.getOne(id);
    return (monitor);
  }
  @Delete('/:id')
  @HttpCode(204)
  async removeMonitor(@Param('id') id:string ) : Promise<void> {
    await this.monitorsService.deleteOne(id);
  }
}