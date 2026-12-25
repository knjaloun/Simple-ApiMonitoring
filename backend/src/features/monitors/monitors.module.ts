import {Module} from "@nestjs/common";
import {MonitorsRepoModule} from '../../repositories/monitors/monitors.module.js';
import {MonitorsController} from './monitors.controller.js';
import {MonitorsService} from './monitors.service.js';
import {JobsModule} from '../../infrastructure/jobs/jobs.module.js';
import {AnalyticsModule} from '../../repositories/analytics/analytics.module.js';

@Module({
  imports : [MonitorsRepoModule, JobsModule, AnalyticsModule],
  providers : [MonitorsService],
  controllers : [MonitorsController]

})
export class MonitorsModule {}