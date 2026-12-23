import {z} from 'zod'

export const signupDto = z.object({
  email: z.email(),
  password: z.string().min(8).max(32)
});
export type SignUpDto = z.infer<typeof signupDto>;