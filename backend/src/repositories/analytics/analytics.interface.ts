import type{Analytics, AnalyticsRow} from './analytics.shema.js';

export interface IAnalyticsRepository {
  getAnalytics(monitorId:string) : Promise<AnalyticsRow[] | null>;
  createAnalytics(data:AnalyticsRow) : Promise<void>;
  deleteAnalytics(monitorId:string) : Promise<void>;
}