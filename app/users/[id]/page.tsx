import styles from '@/app/page.module.css';
import {UserClientService} from '@/core/adapters/out/client/UserClientService';
import {UserComponent} from '@/shared/components/UserComponent';
import {TextComponent} from '@/shared/components/TextComponent';

const loadUser = async (id: string) => {
  const userClientService = new UserClientService();
  const user = await userClientService.getUserByID(id);
  return user;
};

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{id: string}>;
}) {
  const {id} = await params;
  let user = null;
  try {
    user = await loadUser(id);
  } catch {
    user = null;
  }

  return (
    <main className={styles.main} aria-label="user-page">
      <TextComponent type="d1">
        User Detail Page
      </TextComponent>
      {user ? <UserComponent user={user} /> : <p>User not found</p>}
    </main>
  );
}
