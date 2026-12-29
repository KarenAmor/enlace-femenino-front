import {cleanup, render, screen} from '@testing-library/react';
import {Loader} from '.';
import {act} from 'react-dom/test-utils';

describe('TextComponent', () => {
  afterEach(cleanup);

  it('should render default without props', async () => {
    await act(async () => {
      render(<Loader />);
    });

    expect(screen.getByLabelText('Loading...')).toBeInTheDocument();
  });

  it('should render with logo', async () => {
    await act(async () => {
      render(<Loader processing={false} />);
    });

    expect(screen.getByLabelText('Loading...')).toBeInTheDocument();
  });

  it('should render for another locale', async () => {
    await act(async () => {
      render(<Loader processing={false} locale="pa" />);
    });

    expect(screen.getByLabelText('Loading...')).toBeInTheDocument();
  });
});
