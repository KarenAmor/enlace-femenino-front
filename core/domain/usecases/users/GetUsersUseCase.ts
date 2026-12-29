import {User} from '@/core/domain/model/users/User';
import {IUserRepository} from '@/core/domain/interfaces/users/IUserRepository';
import {UserFilterCommand} from '../../model/users/UserCommand';

class GetUsersUseCase {
  constructor(private UserRepository: IUserRepository) {}

  async apply(command: UserFilterCommand): Promise<User[]> {
    const {filters} = command;
    const users = await this.UserRepository.getUsers(filters);
    return users;
  }
}

export {GetUsersUseCase};
