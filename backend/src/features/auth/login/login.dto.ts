import {z} from 'zod';


export const loginDto = z.object({
  email: z.email(),
  password: z.string().min(8).max(32)
});

export type LoginDTO = z.infer<typeof loginDto>;