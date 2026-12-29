import {render, cleanup} from '@testing-library/react';
import {IconComponent} from './index';

describe('UserPage', () => {
  afterEach(cleanup);

  it('renders icon component', () => {
    const {getByLabelText} = render(<IconComponent icon="logo" />);

    const svg = getByLabelText('logo', {selector: 'svg'});

    expect(svg).toBeInTheDocument();
  });

  it('should no render anything if logo does not exists', () => {
    const {queryByLabelText} = render(<IconComponent icon="foo" />);

    const svg = queryByLabelText('foo', {selector: 'svg'});

    expect(svg).toBeNull();
  });

  it('should apply size if this is provided as prop', () => {
    const {getByLabelText} = render(<IconComponent icon="logo" size={132} />);

    const svg = getByLabelText('logo', {selector: 'svg'});

    const widthAttr = svg.getAttribute('width');
    const styleWidth = svg.style.width;

    expect(widthAttr || styleWidth).toContain('132');
  });
});
