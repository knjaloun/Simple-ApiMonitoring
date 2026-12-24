import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { InjectQueue } from '@nestjs/bullmq';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectQueue('analytics') private readonly analyticsQueue: Queue,
  ) {}

  async startMonitoring(monitorId: string, url: string): Promise<void> {
    await this.analyticsQueue.upsertJobScheduler(
      `monitor-${monitorId}`,
      { every: 10_000 },
      { name: 'check-api', data: { monitorId, url } },
    );
  }

  async stopMonitoring(monitorId: string): Promise<void> {
    await this.analyticsQueue.removeJobScheduler(`monitor-${monitorId}`);
  }
}