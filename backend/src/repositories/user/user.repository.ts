import {Injectable} from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { MySql2Database } from 'drizzle-orm/mysql2';
import type {IUserRepository} from './user.interface.js';
import type { User, UserRow } from './user.shema.js';
import {userTable} from '../../infrastructure/db/schema.js';
import {eq} from 'drizzle-orm'

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectDrizzle()
    private readonly db: MySql2Database,
  ) {}
  async create(user: UserRow): Promise<void> {
    await this.db.insert(userTable).values({
      id: user.id,
      email: user.email,
      password: user.passwordHash,
    });
  }
  async findByEmail(userEmail: string): Promise<User | null> {
    const result = await this.db
      .select({
        id: userTable.id,
        email: userTable.email,
        emailVerified: userTable.emailVerified,
        status: userTable.status,
        createdAt: userTable.createdAt,
      })
      .from(userTable)
      .where(eq(userTable.email, userEmail));

    if (result.length === 0) {
      return null;
    }

    const { id, email, emailVerified, status, createdAt } = result[0];

    return {
      id,
      email,
      emailVerified,
      status,
      createdAt,
    };
  }

  async findById(id_: string): Promise<User | null> {
    const result = await this.db
      .select({
        id: userTable.id,
        email: userTable.email,
        emailVerified: userTable.emailVerified,
        status: userTable.status,
        createdAt: userTable.createdAt,
      })
      .from(userTable)
      .where(eq(userTable.id, id_));

    if (result.length === 0) {
      return null;
    }

    const { id, email, emailVerified, status, createdAt } = result[0];

    return {
      id,
      email,
      emailVerified,
      status,
      createdAt,
    };
  }

  async findCredentials(
    email_: string,
  ): Promise<{ passwordHash: string; user: User } | null> {
    const result = await this.db
      .select({
        passwordHash: userTable.password,
        id: userTable.id,
        email: userTable.email,
        emailVerified: userTable.emailVerified,
        status: userTable.status,
        createdAt: userTable.createdAt,
      })
      .from(userTable)
      .where(eq(userTable.email, email_));

    if (result.length === 0) return null;

    const row = result[0];

    const user: User = {
      id: row.id,
      email: row.email,
      emailVerified: row.emailVerified,
      status: row.status,
      createdAt: row.createdAt,
    };

    return {
      passwordHash: row.passwordHash,
      user,
    };
  }
}