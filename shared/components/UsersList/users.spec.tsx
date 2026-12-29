import {render} from '@testing-library/react';
import {Users} from '.';

describe('UserPage', () => {
  it('renders a list of users', () => {
    const users = [
      {id: '1', name: 'John', email: 'john@example.com'},
      {id: '2', name: 'Jane', email: 'jane@example.com'},
    ];

    const {getByText} = render(<Users users={users} />);

    users.forEach(user => {
      expect(getByText(`ID: ${user.id}`)).toBeInTheDocument();
      expect(getByText(`Name: ${user.name}`)).toBeInTheDocument();
      expect(getByText(`Email: ${user.email}`)).toBeInTheDocument();
    });
  });
});
