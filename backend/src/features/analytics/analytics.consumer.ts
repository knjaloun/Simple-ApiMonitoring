import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('analytics', {concurrency: 5})
export class AnalyticsConsumer  extends WorkerHost{
  async process(job: Job): Promise<void> {
    console.log(`hallo Im working  now on this : ${job.data.monitorId} to ${job.data.url}`);

  }
}
