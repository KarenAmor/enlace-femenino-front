import {User} from '@/core/domain/model/users/User';
import {IUserRepository} from '@/core/domain/interfaces/users/IUserRepository';
import {UserIDCommand} from '../../model/users/UserCommand';

class GetUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async apply(command: UserIDCommand): Promise<User | null> {
    const {id} = command;
    const user = await this.userRepository.getUserByID(id);
    return user;
  }
}

export {GetUserUseCase};
