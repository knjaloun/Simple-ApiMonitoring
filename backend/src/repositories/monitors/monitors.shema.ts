import {z} from 'zod'

export const monitorsShema = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string(),
  url: z.string(),
  interval: z.number().min(10),
  timeout: z.number().min(1),
});

export const monitorShemaRow = monitorsShema.extend({
  createdAt: z.date(),
  isActive: z.boolean(),
})

export type Monitor = z.infer<typeof monitorsShema>;
export type MonitorRow  = z.infer<typeof monitorShemaRow>;
