import {Controller, Get } from '@nestjs/common';
import {HealthService} from './health.service.js';
import {Public} from '@nestjs/authentication'
@Public()
@Controller('/health')
export class HealthController {
  constructor(private healthService: HealthService) {}
  @Get()
  async health()
  {
    return (await this.healthService.execute());
  }
}