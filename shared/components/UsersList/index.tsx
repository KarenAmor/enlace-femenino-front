'use client';

import {User} from '@/core/domain/model/users/User';
import {UserComponent} from '@/shared/components/UserComponent';

interface UsersProps {
  users: User[];
}

function Users({users}: UsersProps) {
  return (
    <>
      {users.map(user => (
        <UserComponent user={user} key={user.id} asLink />
      ))}
    </>
  );
}

export {Users};
