import {mysqlTable, varchar, boolean, mysqlEnum, timestamp} from 'drizzle-orm/mysql-core';

export const userTable = mysqlTable('users',{
  id: varchar({length: 36}).primaryKey(),
  email: varchar({length: 254 }).unique().notNull(),
  password: varchar({length: 254}).notNull(),
  emailVerified: boolean().default(false).notNull(),
  status: mysqlEnum(['deleted', 'active']).default('active').notNull(),
  createdAt: timestamp().notNull().defaultNow()
});