import {AxiosResponse} from 'axios';
import {ExternalAPI} from '../../config/http/ExternalClient';
import {IUserRepository} from '@/core/domain/interfaces/users/IUserRepository';
import {User} from '@/core/domain/model/users/User';
import {logger} from '@/logger';

class UserRepository implements IUserRepository {
  async getUsers(filters: {name?: string; email?: string}): Promise<User[]> {
    logger.info({filters}, '[UserRepository] Fetching users from external API');
    
    try {
      const response: AxiosResponse<any[]> = await ExternalAPI.get('/users');
      let users = response.data.map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
      }));
      
      if (filters?.name || filters?.email) {
        users = users.filter(user => {
          if (filters.name && !user.name.toLowerCase().includes(filters.name.toLowerCase())) {
            return false;
          }
          if (filters.email && !user.email.toLowerCase().includes(filters.email.toLowerCase())) {
            return false;
          }
          return true;
        });
      }
      
      logger.info(
        {count: users.length, filters}, 
        '[UserRepository] Successfully fetched users from external API'
      );
      
      return users;
    } catch (error) {
      logger.error(
        {error, filters}, 
        '[UserRepository] Failed to fetch users from external API'
      );
      throw Error(`${error}`);
    }
  }

  async getUserByID(id: string): Promise<User | null> {
    logger.info({id}, '[UserRepository] Fetching user by ID from external API');
    
    try {
      const response = await ExternalAPI.get(`/users/${id}`);
      const {data} = response;
      const user: User = {
        id: data.id,
        name: data.name,
        email: data.email,
      };
      
      logger.info(
        {userId: user.id}, 
        '[UserRepository] Successfully fetched user from external API'
      );
      
      return user;
    } catch (error) {
      logger.error(
        {error, id}, 
        '[UserRepository] Failed to fetch user by ID from external API'
      );
      throw Error(`${error}`);
    }
  }

  async createUser(user: User): Promise<User> {
    logger.info({user}, '[UserRepository] Creating user in external API');
    
    try {
      const response: AxiosResponse<any> = await ExternalAPI.post('/users', {
        name: user.name,
        email: user.email,
      });
      const {data} = response;
      const createdUser: User = {
        id: data.id || user.id,
        name: data.name,
        email: data.email,
      };
      
      logger.info(
        {userId: createdUser.id}, 
        '[UserRepository] Successfully created user in external API'
      );
      
      return createdUser;
    } catch (error) {
      logger.error(
        {error, user}, 
        '[UserRepository] Failed to create user in external API'
      );
      throw Error(`${error}`);
    }
  }
}

export {UserRepository};
