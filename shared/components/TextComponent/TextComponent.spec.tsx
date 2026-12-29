import {cleanup, render} from '@testing-library/react';
import {TextComponent} from '.';

describe('TextComponent', () => {
  afterEach(cleanup);

  it('should render', () => {
    const {getByText} = render(
      <TextComponent type="d1">Hello World!!</TextComponent>
    );

    expect(getByText('Hello World!!')).toBeInTheDocument();
  });

  it('should no render if type prop is invalid', () => {
    const {queryByLabelText} = render(
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      <TextComponent>Hello World!!</TextComponent>
    );

    expect(queryByLabelText('Hello World!!')).toBeNull();
  });

  it('should show empty className if boolean prop className is not defined', () => {
    const {getByText} = render(
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      <TextComponent type="d1" foo="true">
        Hello World!!
      </TextComponent>
    );

    const text = getByText('Hello World!!');

    expect(text.classList).toContain('foo');
  });

  it('should change html tag basic props', () => {
    const {getByText} = render(
      <TextComponent type="d1" id="my-id" className="my-className" color="blue">
        Hello World!!
      </TextComponent>
    );

    const text = getByText('Hello World!!');

    expect(text.id).toContain('my-id');
    expect(text.classList).toContain('my-className');
    expect(text.attributes.getNamedItem('color')?.value).toBe('blue');
  });
});
