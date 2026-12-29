 
import {User} from '@/core/domain/model/users/User';

interface IUserRepository {
  getUsers(filters: {name?: string; email?: string}): Promise<User[]>;
  createUser(user: User): Promise<User>;
  getUserByID(id: string): Promise<User | null>;
}

export type {IUserRepository};
