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
import {AnalyticsService} from '../analytics/analytics.service.js';
import type {Analytics} from '../../repositories/analytics/analytics.shema.js';


@Controller('/monitors')
export class MonitorsController {
  constructor(
    private readonly monitorsService: MonitorsService,
    private readonly analyticsService: AnalyticsService,
  ) {}
  @Post()
  async create(
    @CurrentUser() currentUser: User,
    @Body({ schema: registerMonitorsDto }) body: RegisterMonitorsDTO,
  ) {
    const data = await this.monitorsService.register(body, currentUser.id);
    await this.analyticsService.startMonitoring(data.monitorId, data.url);
    return { status: 'ok' };
  }
  @Get()
  async getMonitors(@CurrentUser() currentUser: User): Promise<MonitorsDTO[]> {
    const monitors = await this.monitorsService.getAll(currentUser.id);
    return monitors;
  }
  @Get('/:id')
  async getOne(@Param('id') id: string): Promise<MonitorsDTO> {
    const monitor = await this.monitorsService.getOne(id);
    return monitor;
  }
  @Delete('/:id')
  @HttpCode(204)
  async removeMonitor(@Param('id') id: string): Promise<void> {
    await this.monitorsService.deleteOne(id);
  }
  @Post('/stop/:id')
  @HttpCode(200)
  async stopMonitoring(@Param('id') id: string): Promise<void> {
    await this.analyticsService.stopMonitoring(id);
  }

  @Post('/start/:id')
  @HttpCode(200)
  async startMonitoring(@Param('id') id: string): Promise<void> {
    const url = await this.monitorsService.getMonitorUrl(id);
    await this.analyticsService.startMonitoring(id, url);
  }
  @Get('/:id/analytics')
  async getAnalytics(@Param('id') id: string) : Promise<Analytics[]> {
    const data = await this.monitorsService.getMonitorAnalytics(id);
    return (data);
  }
}