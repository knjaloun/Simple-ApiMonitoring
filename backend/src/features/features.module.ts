import {Module} from "@nestjs/common";
import {HealthModule} from './health/health.module.js';
import {AuthModule} from './auth/auth.module.js';
import {ProfileModule} from './profile/profile.module.js';

@Module({
  imports: [HealthModule, AuthModule, ProfileModule],
})
export class FeaturesModule {}