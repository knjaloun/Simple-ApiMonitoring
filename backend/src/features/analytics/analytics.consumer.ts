import { Processor, WorkerHost, OnWorkerEvent } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import {AnalyticsRepository} from '../../repositories/analytics/analytics.repository.js';
import {AnalyticsRow} from '../../repositories/analytics/analytics.shema.js';
import {randomUUID} from 'node:crypto';
import { z } from 'zod';



@Processor('analytics', {concurrency: 5})
export class AnalyticsConsumer  extends WorkerHost{
  constructor(private readonly analyticsRepository: AnalyticsRepository) {
    super();
  }
  async process(job: Job): Promise<void> {
    const shema = z.coerce.date();
    const startTimeInMs = Date.now();
   try{
     const response = await fetch(job.data.url ?? '',{
       signal : AbortSignal.timeout(2000),
       method: 'GET',
     }
     );
     const analytics: AnalyticsRow = {
       id: randomUUID(),
       monitorId: job.data.monitorId,
       statusCode: response.status,
       responseTime: Date.now() - startTimeInMs,
       status: response.ok ? 'success' : 'failure',
       errorMessage: null,
       isAvailable: response.ok,
       responseSize: Number(response.headers.get('content-length')),
       checkedAt: shema.parse(startTimeInMs)
     };
     await this.analyticsRepository.createAnalytics(analytics);
   }
   catch(e){

     if (!(e instanceof  Error))
        return;
     const analytics: AnalyticsRow = {
       id: randomUUID(),
       monitorId: job.data.monitorId,
       statusCode: null,
       responseTime: 0,
       status: 'failure',
       errorMessage: e.message,
       isAvailable: false,
       responseSize: 0,
       checkedAt: shema.parse(startTimeInMs),
     };
     if (e.name === "TimeoutError")
       analytics.status = 'timeout';

     await this.analyticsRepository.createAnalytics(analytics);
   }

  }
  @OnWorkerEvent('completed')
  async onCompleted(job: Job): Promise<void> {
    console.log(`completed job monitor-${job.data.monitorId}`);
  }

}
