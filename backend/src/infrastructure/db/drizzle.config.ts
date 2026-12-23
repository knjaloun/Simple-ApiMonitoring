
import { defineConfig } from 'drizzle-kit';
import { config } from 'dotenv';
import { expand } from 'dotenv-expand';

expand(config({ path: '.development.env' }));


export default defineConfig({
  dialect: 'mysql',
  schema: './src/infrastructure/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env['MYSQL_URL']!,
  },
});
