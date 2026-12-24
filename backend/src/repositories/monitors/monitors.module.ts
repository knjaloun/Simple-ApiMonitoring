import {Module} from "@nestjs/common";
import {MonitorsRepository} from './monitors.repository.js';

@Module({
  providers: [MonitorsRepository],
  exports: [MonitorsRepository],
})
export class MonitorsRepoModule {
}