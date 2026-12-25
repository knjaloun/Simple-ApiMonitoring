import {mysqlTable, varchar, boolean, mysqlEnum, timestamp, int,text} from 'drizzle-orm/mysql-core';

export const userTable = mysqlTable('users',{
  id: varchar('id', {length: 36}).primaryKey(),
  email: varchar('email', {length: 254 }).unique().notNull(),
  password: varchar('password', {length: 254}).notNull(),
  emailVerified: boolean('emailVerified').default(false).notNull(),
  status: mysqlEnum('status',['deleted', 'active']).default('active').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow()
});

export const monitorTable = mysqlTable('monitors', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('userId', { length: 36 })
    .notNull()
    .references(() => userTable.id),
  name: varchar('name', { length: 255 }).notNull(),
  url: varchar('url', { length: 2048 }).notNull(),
  interval: int('interval').default(60).notNull(),
  timeout: int('timeout').default(30).notNull(),
  isActive: boolean('isActive').default(true).notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
});

export const analyticsTable = mysqlTable('analytics', {
  id: varchar('id', { length: 36 }).primaryKey(),
  monitorId: varchar('monitorId', { length: 36 })
    .notNull()
    .references(() => monitorTable.id),
  statusCode: int('statusCode'),
  responseTime: int('responseTime').notNull(),
  status: mysqlEnum('status', ['success', 'failure', 'timeout']).notNull(),
  errorMessage: text('errorMessage'),
  isAvailable: boolean('isAvailable').notNull(),
  responseSize: int('responseSize').default(0).notNull(),
  checkedAt: timestamp('checkedAt').notNull(),
});