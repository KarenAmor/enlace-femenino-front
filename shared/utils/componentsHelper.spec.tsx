import {resolvedComponent} from './componentsHelper';
import {render} from '@testing-library/react';

describe('componentsHelper', () => {
  const Component = jest.fn().mockReturnValue(() => <div>Hello World!!</div>);

  it('should return null if component or props was no provider', async () => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const result = await resolvedComponent();
    expect(result).toBeNull();
  });

  it('should return awaited component when props and component has been provided', async () => {
    const props = {
      params: {
        id: '1',
        slug: 'slug',
      },
    };

    await resolvedComponent(Component, props);
    expect(Component).toHaveBeenCalled();
  });

  it('should render async component', async () => {
    const AsyncComponent = async () => <div>Hello World!!</div>;

    const props = {
      params: {
        id: '1',
        slug: 'slug',
      },
    };

    const MyComponent = await resolvedComponent(AsyncComponent, props);

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const {getByText} = render(<MyComponent />);

    expect(getByText('Hello World!!')).toBeInTheDocument();
  });
});
