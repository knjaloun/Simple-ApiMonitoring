import {Injectable } from '@nestjs/common';
import type{Monitor, MonitorRow} from './monitors.shema.js';
import type {IMonitorRepository} from './monitors.interface.js';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { MySql2Database } from 'drizzle-orm/mysql2';
import {monitorTable} from '../../infrastructure/db/schema.js';
import {eq} from 'drizzle-orm'

@Injectable()
export class MonitorsRepository implements IMonitorRepository {
  constructor(
    @InjectDrizzle()
    private readonly db: MySql2Database,
  ) {}

  async findMonitorById(id:string): Promise<MonitorRow | null> {
    const result = await this.db.select().from(monitorTable).where(eq(monitorTable.id, id));
    if (result.length === 0)
      return null;
    return result[0];
  }
  async findMonitors(userId:string): Promise<MonitorRow[] | null>
  {
    const result = await this.db.select().from(monitorTable).where(eq(monitorTable.userId, userId));
    if (result.length === 0)
      return null;
    return (result);
  }
  async createMonitor(data: Monitor): Promise<void> {
    await this.db.insert(monitorTable).values({
      id: data.id,
      userId: data.userId,
      name: data.name,
      url: data.url,
      interval: data.interval,
      timeout: data.timeout,
    });

  }
  async deleteMonitor(id:string): Promise<void> {
    await this.db.delete(monitorTable).where(eq(monitorTable.id, id));
  }
}