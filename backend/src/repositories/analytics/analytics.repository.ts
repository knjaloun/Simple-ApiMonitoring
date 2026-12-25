import {Injectable} from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { MySql2Database } from 'drizzle-orm/mysql2';
import type {IAnalyticsRepository} from './analytics.interface.js';
import type { Analytics, AnalyticsRow } from './analytics.shema.js';
import {analyticsTable} from '../../infrastructure/db/schema.js';
import { eq } from 'drizzle-orm';

@Injectable()
export class AnalyticsRepository implements IAnalyticsRepository{
  constructor(@InjectDrizzle() private readonly db: MySql2Database){}
  
  async getAnalytics(monitorId: string) : Promise<AnalyticsRow[] | null>
  {
    const analytics = await this.db
      .select()
      .from(analyticsTable)
      .where(eq(analyticsTable.monitorId, monitorId));
    if (analytics.length === 0)
      return null;
    return analytics;

  }
  async createAnalytics(data: AnalyticsRow) : Promise<void>
  {
    await this.db.insert(analyticsTable).values(data);
  }
  async deleteAnalytics(monitorId: string) : Promise<void>
  {
    await this.db
      .delete(analyticsTable)
      .where(eq(analyticsTable.monitorId, monitorId));
  }
}
