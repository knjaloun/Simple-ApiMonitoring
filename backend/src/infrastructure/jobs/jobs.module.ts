import {Module} from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import {ConfigService} from '@nestjs/config';
import {ConfigModule} from '@nestjs/config';
import {AnalyticsService} from '../../features/analytics/analytics.service.js';
import {AnalyticsConsumer} from '../../features/analytics/analytics.consumer.js';
import {AnalyticsModule} from '../../repositories/analytics/analytics.module.js';

@Module({
  imports: [
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        connection: {
          port: config.getOrThrow('REDIS_PORT'),
          host: config.getOrThrow('REDIS_HOST'),
        },
      }),
    }),
    BullModule.registerQueue({
      name: 'analytics',
    }),
    AnalyticsModule,
  ],
  providers: [AnalyticsService, AnalyticsConsumer],
  exports: [AnalyticsService],
})
@Module({})
export class JobsModule {}