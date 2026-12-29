import {cookies} from 'next/headers';

export async function getAppCookies(key: string) {
  const cookieStore = await cookies();
  const cookie = cookieStore.get?.(key);

  return cookie?.value;
}

export async function setAppCookies(key: string, value: string) {
  const cookieStore = await cookies();
  cookieStore.set(key, value, {
    path: '/',
    httpOnly: true,
  });
}
