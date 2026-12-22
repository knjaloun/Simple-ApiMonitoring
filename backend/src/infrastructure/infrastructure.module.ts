import {Module} from '@nestjs/common';
import {ConfigurationModule} from './config/configuration.module.js';
import {DbModule} from './db/db.module.js';


@Module({
  imports: [ConfigurationModule, DbModule],
})
export class InfrastructureModule {}