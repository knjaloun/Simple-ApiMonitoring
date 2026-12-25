import {Module} from "@nestjs/common";
import {HealthModule} from './health/health.module.js';
import {AuthModule} from './auth/auth.module.js';
import {ProfileModule} from './profile/profile.module.js';
import {MonitorsModule} from './monitors/monitors.module.js';


@Module({
  imports: [HealthModule, AuthModule, ProfileModule, MonitorsModule],
})
export class FeaturesModule {}