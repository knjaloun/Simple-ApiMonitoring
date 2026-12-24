import {z} from 'zod'

export const configurationShema = z.object({
  APP_URL: z.string().min(8),
  PORT: z.coerce.number().min(1).max(65535),
  MYSQL_PORT: z.coerce.number().min(1).max(65535),
  MYSQL_USER: z.string().min(1),
  MYSQL_USER_PWD: z.string().min(8),
  MYSQL_DB: z.string().min(1),
  MYSQL_URL: z.string().min(8),
  REDIS_PORT:  z.coerce.number().min(1).max(65535),
  REDIS_HOST_PORT: z.coerce.number().min(1).max(65535),
  REDIS_HOST: z.string().min(1),
});
