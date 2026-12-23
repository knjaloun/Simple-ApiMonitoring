import { Module } from '@nestjs/common';
import {InfrastructureModule} from './infrastructure/infrastructure.module.js';
import {FeaturesModule} from './features/features.module.js';
import {RepositoryModule} from './repositories/repositories.module.js';

@Module({
  imports: [InfrastructureModule, FeaturesModule, RepositoryModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
