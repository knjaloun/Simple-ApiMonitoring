import {Injectable, ServiceUnavailableException} from "@nestjs/common";
import { InjectDrizzle } from '@nestjs/drizzle';
import type { MySql2Database } from 'drizzle-orm/mysql2';
import type {HealthResponse} from './health.response.js';
import { sql } from 'drizzle-orm';

@Injectable()
export class HealthService {
  constructor(
    @InjectDrizzle()
    private readonly  db: MySql2Database,
  )
  {}

  async execute(): Promise<HealthResponse>
  {
      let timer: ReturnType<typeof setTimeout>;
      try {
        const query = this.db.execute(sql`SELECT 1`);
        const timeout = new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            reject(new Error('Database health check timed out.'));
          }, 4000);
        });
        await Promise.race([timeout, query]);
        return {
          status: 'ok',
          timestamp: new Date(),
        };
      } catch (e: unknown) {
        console.error('Health check failed:', e, (e as Error).cause);
        throw new ServiceUnavailableException('Database is unavailable');
      }
      finally {
        clearTimeout(timer!);
      }
  }

}