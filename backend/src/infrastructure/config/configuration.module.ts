import {Module} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {configurationShema} from './configuration.schema.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.development.env',
      expandVariables: true,
      validate: (config) => configurationShema.parse(config),
    }),
  ],
})
export class ConfigurationModule {}