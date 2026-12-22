import { Module } from '@nestjs/common';
import {InfrastructureModule} from './infrastructure/infrastructure.module.js';
import {FeaturesModule} from './features/features.module.js';

@Module({
  imports: [InfrastructureModule, FeaturesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
