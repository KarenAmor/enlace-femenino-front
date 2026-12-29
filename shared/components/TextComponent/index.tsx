import {memo} from 'react';
import {textTypes} from './componentsList';

export type TagTypes =
  | 'd1'
  | 'd2'
  | 'd3'
  | 'd4'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'b1'
  | 'b2'
  | 'b3'
  | 'link';

export interface TextComponentProps {
  children: React.ReactNode;
  type: TagTypes;
  bold?: boolean;
  regular?: boolean;
  italic?: boolean;
  underline?: boolean;
  light?: boolean;
  thin?: boolean;
  pointer?: boolean;
}

type TProps = TextComponentProps & React.HTMLAttributes<HTMLElementTagNameMap>;

function Component(props: TProps) {
  return textTypes[props.type]?.({...props}) ?? null;
}

const TextComponent = memo(Component);

export {TextComponent};
