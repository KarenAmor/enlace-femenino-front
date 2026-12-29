import {cleanup, render} from '@testing-library/react';
import {Badge} from './';

// Need to implement morebadge statuses in the component
describe('Badge Component test', () => {
  afterEach(cleanup);

  it('should render', async () => {
    const {getByLabelText} = render(<Badge text="text" />);

    expect(getByLabelText('badge-component')).toBeInTheDocument();
  });

  it('should render rpimary badge', async () => {
    const {getByLabelText} = render(<Badge text="text" status="primary" />);

    const badge = getByLabelText('badge-component');

    expect(badge.classList).toContain('badge-primary');
  });

  it('should render success badge', async () => {
    const {getByLabelText} = render(<Badge text="text" status="success" />);

    const badge = getByLabelText('badge-component');

    expect(badge.classList).not.toContain('badge-primary');
  });
});
