import { GetUsersUseCase } from '@/core/domain/usecases/users/GetUsersUseCase';
import { GetUserUseCase } from '@/core/domain/usecases/users/GetUserUseCase';
import { CreateUserUseCase } from '@/core/domain/usecases/users/CreateUserUseCase';
import { UserRepository } from '@/core/adapters/out/http-client/UserRepository';
import { User } from '@/core/domain/model/users/User';
import { logger } from '@/logger';
import { 
  UserFilterCommand, 
  UserIDCommand, 
  UserCreatedCommand 
} from '@/core/domain/model/users/UserCommand';

class UserController {
  private userRepository: UserRepository;
  private getUsersUseCase: GetUsersUseCase;
  private getUserUseCase: GetUserUseCase;
  private createUserUseCase: CreateUserUseCase;

  constructor() {
    logger.info('[UserController] Initializing controller with use cases');
    this.userRepository = new UserRepository();
    this.getUsersUseCase = new GetUsersUseCase(this.userRepository);
    this.getUserUseCase = new GetUserUseCase(this.userRepository);
    this.createUserUseCase = new CreateUserUseCase(this.userRepository);
  }

  async getUsers(filters: { name?: string; email?: string }): Promise<User[]> {
    logger.info({filters}, '[UserController] Executing GetUsersUseCase');
    
    try {
      const command: UserFilterCommand = { filters };
      const users = await this.getUsersUseCase.apply(command);
      
      logger.info(
        {count: users.length}, 
        '[UserController] GetUsersUseCase executed successfully'
      );
      
      return users;
    } catch (error) {
      logger.error(
        {error, filters}, 
        '[UserController] GetUsersUseCase failed'
      );
      throw error;
    }
  }

  async getUserByID(id: string): Promise<User | null> {
    logger.info({id}, '[UserController] Executing GetUserUseCase');
    
    try {
      const command: UserIDCommand = { id };
      const user = await this.getUserUseCase.apply(command);
      
      logger.info(
        {userId: user?.id, found: !!user}, 
        '[UserController] GetUserUseCase executed successfully'
      );
      
      return user;
    } catch (error) {
      logger.error(
        {error, id}, 
        '[UserController] GetUserUseCase failed'
      );
      throw error;
    }
  }

  async createUser(userData: { id?: string; name: string; email: string }): Promise<User> {
    logger.info({userData}, '[UserController] Executing CreateUserUseCase');
    
    try {
      const command: UserCreatedCommand = {
        id: userData.id || '',
        name: userData.name,
        email: userData.email,
      };
      const user = await this.createUserUseCase.apply(command);
      
      logger.info(
        {userId: user.id}, 
        '[UserController] CreateUserUseCase executed successfully'
      );
      
      return user;
    } catch (error) {
      logger.error(
        {error, userData}, 
        '[UserController] CreateUserUseCase failed'
      );
      throw error;
    }
  }
}

export { UserController };
