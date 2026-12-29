import {AxiosResponse} from 'axios';
import {LocalAPI} from '../../config/http/LocalClient';
import {User} from '@/core/domain/model/users/User';
import {logger} from '@/logger';
import qs from 'qs';

class UserClientService {
  async getUsers(filters: {name?: string; email?: string}): Promise<User[]> {
    logger.info({filters}, '[UserClientService] Fetching users from API');
    
    try {
      const path = '/users';
      const queryParams = qs.stringify(filters, {skipNulls: true});
      const url = queryParams ? `${path}?${queryParams}` : `${path}`;

      const response: AxiosResponse<User[]> = await LocalAPI.get(url);
      
      logger.info(
        {count: response.data.length}, 
        '[UserClientService] Successfully fetched users'
      );
      
      return response.data;
    } catch (error) {
      logger.error(
        {error, filters}, 
        '[UserClientService] Failed to fetch users'
      );
      throw Error(`Failed to fetch users: ${error}`);
    }
  }

  async getUserByID(id: string): Promise<User | null> {
    logger.info({id}, '[UserClientService] Fetching user by ID from API');
    
    try {
      const response: AxiosResponse<User> = await LocalAPI.get(`/users/${id}`);
      
      logger.info(
        {userId: response.data.id}, 
        '[UserClientService] Successfully fetched user'
      );
      
      return response.data;
    } catch (error) {
      logger.error(
        {error, id}, 
        '[UserClientService] Failed to fetch user by ID'
      );
      throw Error(`Failed to fetch user: ${error}`);
    }
  }

  async createUser(user: Omit<User, 'id'>): Promise<User> {
    logger.info({user}, '[UserClientService] Creating user via API');
    
    try {
      const response: AxiosResponse<User> = await LocalAPI.post('/users', user);
      
      logger.info(
        {userId: response.data.id}, 
        '[UserClientService] Successfully created user'
      );
      
      return response.data;
    } catch (error) {
      logger.error(
        {error, user}, 
        '[UserClientService] Failed to create user'
      );
      throw Error(`Failed to create user: ${error}`);
    }
  }
}

export {UserClientService};
