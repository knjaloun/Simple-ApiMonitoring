import {Module} from '@nestjs/common';
import {ConfigurationModule} from './config/configuration.module.js';
import {DbModule} from './db/db.module.js';
import {JobsModule} from './jobs/jobs.module.js';

@Module({
  imports: [ConfigurationModule, DbModule, JobsModule],
})
export class InfrastructureModule {}