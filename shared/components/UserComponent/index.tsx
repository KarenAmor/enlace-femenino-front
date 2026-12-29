import {User} from '@/core/domain/model/users/User';
import Link from 'next/link';

type UserProps = {
  user: User;
  asLink?: boolean;
};

export function UserComponent({user, asLink}: UserProps) {
  if (asLink)
    return (
      <Link href={`/users/${user.id}`}>
        <UserComponentContent user={user} />
      </Link>
    );

  return <UserComponentContent user={user} />;
}

function UserComponentContent({user}: {user: User}) {
  return (
    <>
      <p> ID: {user.id} </p>
      <p> Name: {user.name} </p>
      <p> Email: {user.email} </p>
    </>
  );
}
