import {User} from '@/core/domain/model/users/User';
import {IUserRepository} from '@/core/domain/interfaces/users/IUserRepository';
import {UserCreatedCommand} from '../../model/users/UserCommand';

class CreateUserUseCase {
  constructor(private UserRepository: IUserRepository) {}

  async apply(command: UserCreatedCommand): Promise<User> {
    const created = await this.UserRepository.createUser(command);
    return created;
  }
}

export {CreateUserUseCase};
