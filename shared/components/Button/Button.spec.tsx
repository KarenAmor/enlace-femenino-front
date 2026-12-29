import {cleanup, render, screen} from '@testing-library/react';
import {ButtonComponent} from './';

describe('Button Componet test', () => {
  afterEach(cleanup);

  it('should render', async () => {
    render(<ButtonComponent>Button</ButtonComponent>);

    expect(screen.getByLabelText('button-component')).toBeInTheDocument();
  });

  it('should render primary button', async () => {
    const {getByLabelText} = render(
      <ButtonComponent type="primary">Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button.classList).toContain('button-primary');
  });

  it('should render secundary button', async () => {
    const {getByLabelText} = render(
      <ButtonComponent type="secundary">Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button.classList).toContain('button-secundary');
  });

  it('should render tertiary button', async () => {
    const {getByLabelText} = render(
      <ButtonComponent type="tertiary">Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button.classList).toContain('button-tertiary');
  });

  it('should render link button', async () => {
    const {getByLabelText} = render(
      <ButtonComponent type="link">Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button.classList).toContain('button-link');
  });

  it('should render puffy button', async () => {
    const {getByLabelText} = render(
      <ButtonComponent size="puffy">Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button.classList).toContain('button-puffy');
  });

  it('should render normal button', async () => {
    const {getByLabelText} = render(
      <ButtonComponent size="normal">Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button.classList).toContain('button-normal');
  });

  it('should render small button', async () => {
    const {getByLabelText} = render(
      <ButtonComponent size="small">Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button.classList).toContain('button-small');
  });

  it('should render xsmall button', async () => {
    const {getByLabelText} = render(
      <ButtonComponent size="xsmall">Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button.classList).toContain('button-xsmall');
  });

  it('should render with icon left', async () => {
    const {getByLabelText} = render(
      <ButtonComponent iconLeft>Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');
    const svg = button.querySelector('svg');

    expect(svg).toBeInTheDocument();
  });

  it('should render with icon right', async () => {
    const {getByLabelText} = render(
      <ButtonComponent iconRight>Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');
    const svg = button.querySelector('svg');

    expect(svg).toBeInTheDocument();
  });

  it('should render with both icons', async () => {
    const {getAllByTestId} = render(
      <ButtonComponent iconRight iconLeft>
        Button
      </ButtonComponent>
    );
    const svgs = getAllByTestId('icon-button');

    expect(svgs.length).toEqual(2);
  });

  it('should render with loader icon', async () => {
    const {getByTestId} = render(
      <ButtonComponent isLoading>Button</ButtonComponent>
    );
    const loader = getByTestId('loader-button');

    expect(loader).toBeInTheDocument();
  });

  it('should render disabled', async () => {
    const {getByLabelText} = render(
      <ButtonComponent disabled>Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    expect(button).toHaveAttribute('disabled');
  });

  it('should call function provided as prop', async () => {
    const mockFn = jest.fn();

    const {getByLabelText} = render(
      <ButtonComponent onClick={mockFn}>Button</ButtonComponent>
    );

    const button = getByLabelText('button-component');

    button.click();

    expect(mockFn).toHaveBeenCalled();
  });
});
