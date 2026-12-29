import {TPageParams} from '@/types';

export async function resolvedComponent<T>(
  Component: (props: TPageParams) => Promise<T>,
  props: TPageParams
): Promise<(() => T) | null> {
  if (!Component || !props) return null;

  const ComponentResolved = await Component(props);

  return () => ComponentResolved;
}
