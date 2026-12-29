import {render} from '@testing-library/react';
import {UserComponent} from './index';

describe('UserPage', () => {
  const user = {id: '1', name: 'John', email: 'john@example.com'};

  it('renders user component', () => {
    const {getByText} = render(<UserComponent user={user} />);

    expect(getByText(`ID: ${user.id}`)).toBeInTheDocument();
    expect(getByText(`Name: ${user.name}`)).toBeInTheDocument();
    expect(getByText(`Email: ${user.email}`)).toBeInTheDocument();
  });

  it('renders user component as link if prop asLink has been provided', () => {
    const {getByRole} = render(<UserComponent user={user} asLink />);

    const a = getByRole('link');

    expect(a).toBeTruthy();
  });
});
