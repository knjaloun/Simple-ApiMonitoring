import {z} from 'zod';


export const userShema = z.object({
  id: z.string(),
  email: z.email(),
  emailVerified: z.boolean(),
  status : z.enum(['deleted', 'active']),
  createdAt: z.date()
});

export const userRowShema = userShema.omit({
  status: true,
  createdAt: true,
  emailVerified: true,
}).extend({
  passwordHash: z.string(),
})

export type User = z.infer<typeof userShema>;
export type UserRow = z.infer<typeof userRowShema>;


