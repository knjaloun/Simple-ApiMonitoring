import {z} from 'zod';

export const registerMonitorsDto = z.object({
  name: z.string(),
  url: z.url(),
  interval: z.number().min(10),
  timeout: z.number().min(1),
});

export const monitorDto = registerMonitorsDto.extend({
  id: z.string(),
  isActive: z.boolean(),
  createdAt: z.date(),
})



export type RegisterMonitorsDTO = z.infer<typeof registerMonitorsDto>;
export type MonitorsDTO = z.infer<typeof monitorDto>;