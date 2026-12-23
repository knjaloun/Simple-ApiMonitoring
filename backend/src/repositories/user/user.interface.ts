import type {User, UserRow} from './user.shema.js'

export interface IUserRepository
{
  findByEmail(userEmail: string): Promise<User | null>;
  findById(id_: string): Promise<User | null>;
  create(user: UserRow): Promise<void>;
  findCredentials(email_: string): Promise<{passwordHash: string, user: User | null} | null>
}