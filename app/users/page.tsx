import styles from '@/app/page.module.css';
import {UserClientService} from '@/core/adapters/out/client/UserClientService';
import {User} from '@/core/domain/model/users/User';
import {Users} from '@/shared/components/UsersList';

const loadUsers = async () => {
  const userClientService = new UserClientService();
  const users = await userClientService.getUsers({});
  return users;
};

export default async function UsersPage() {
  let users: User[] = [];
  try {
    users = await loadUsers();
  } catch {
    users = [];
  }

  return (
    <main className={styles.main} aria-label="users-page">
      <h1>Users</h1>
      <Users users={users} />
    </main>
  );
}
