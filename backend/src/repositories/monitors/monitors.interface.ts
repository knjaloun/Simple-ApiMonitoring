import type {Monitor,MonitorRow } from './monitors.shema.js';

export interface IMonitorRepository{
  findMonitors(userId:string):Promise<MonitorRow[] | null>;
  createMonitor(data: Monitor): Promise<void>;
  findMonitorById(id: string): Promise<MonitorRow | null>;
  deleteMonitor(id: string): Promise<void>;
}