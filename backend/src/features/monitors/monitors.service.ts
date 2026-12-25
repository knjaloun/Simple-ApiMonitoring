import {Injectable, NotFoundException} from '@nestjs/common';
import {MonitorsRepository} from '../../repositories/monitors/monitors.repository.js';
import { RegisterMonitorsDTO, MonitorsDTO } from './monitors.dto.js';
import {randomUUID} from 'node:crypto';
import type{Analytics} from '../../repositories/analytics/analytics.shema.js';
import {AnalyticsRepository} from '../../repositories/analytics/analytics.repository.js';

@Injectable()
export class MonitorsService {
  constructor(private readonly monitorRepository: MonitorsRepository,
              private readonly analyticsRepository: AnalyticsRepository)
  {}

  async register(data: RegisterMonitorsDTO, userId:string): Promise<{monitorId:string, url: string}>
  {
    const id = randomUUID();
    await this.monitorRepository.createMonitor(
      {id: id,
      userId: userId,
        name: data.name,
        url: data.url,
        interval: data.interval,
        timeout: data.timeout,
      });
    return ({monitorId : id, url : data.url});
  }
  async getAll(userId:string) : Promise<MonitorsDTO[]>
  {
     const response = await this.monitorRepository.findMonitors(userId);
     if (!response)
       return [];
    return (response.map(({ userId, ...monitor }) => monitor))
  }
  async getOne(monitorId:string) : Promise<MonitorsDTO>
  {
    const response = await this.monitorRepository.findMonitorById(monitorId);
    if (!response)
      throw new NotFoundException('monitor not found');

      const {userId, ...monitor} = response;
      return monitor;

  }
  async deleteOne(monitorId:string) : Promise<void>
  {
    await this.monitorRepository.deleteMonitor(monitorId);
  }
  async getMonitorUrl(monitorId:string) : Promise<string>
  {
    const data = await this.monitorRepository.findMonitorById(monitorId);
    if (!data)
      throw new NotFoundException('monitor not found');
    return (data.url);

  }

  async getMonitorAnalytics(monitorId:string) : Promise<Analytics[]>
  {
     const analytics = await this.analyticsRepository.getAnalytics(monitorId);
     if (!analytics)
       return ([]);
     return (analytics);
  }


}