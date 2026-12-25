import {z} from 'zod';



export const analyticsRowShema = z.object({
  id: z.string(),
  monitorId: z.string(),
  statusCode: z.number().nullable(),
  responseTime: z.number(),
  status: z.enum(['success', 'failure', 'timeout']),
  errorMessage: z.string().nullable(),
  isAvailable: z.boolean(),
  responseSize: z.number().default(0),
  checkedAt: z.date()
});

export const analyticsShema = analyticsRowShema.omit({ monitorId: true });

export type Analytics = z.infer<typeof analyticsShema>;
export type AnalyticsRow = z.infer<typeof analyticsRowShema>;

