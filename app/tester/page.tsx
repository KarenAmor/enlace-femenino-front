import {Loader} from '@/shared/components/Loader';

export default async function TestPage() {
  return (
    <div aria-label="test-components-page">
      <h1>Test page</h1>

      <Loader />
    </div>
  );
}
