'use client';

import {memo, useMemo} from 'react';
import {IconComponent} from '../IconComponent';

import styles from './Button.module.css';

type TagTypes = 'primary' | 'secundary' | 'tertiary' | 'link';
type SizeTypes = 'puffy' | 'normal' | 'small' | 'xsmall';

enum TagTypesEnum {
  primary = 'primary',
  secundary = 'secundary',
  tertiary = 'tertiary',
  link = 'link',
}

enum SizeTypesEnum {
  puffy = 'puffy',
  normal = 'normal',
  small = 'small',
  xsmall = 'xsmall',
}

export interface ButtonComponentProps {
  children: React.ReactNode | string;
  type?: TagTypes;
  size?: SizeTypes;
  isLoading?: boolean;
  disabled?: boolean;
  iconLeft?: boolean;
  iconRight?: boolean;
  onClick?: () => void;
}

type TProps = ButtonComponentProps & React.HTMLAttributes<HTMLButtonElement>;

function Component(props: TProps) {
  const {
    children,
    type = TagTypesEnum.primary,
    size = SizeTypesEnum.normal,
    iconLeft,
    iconRight,
    isLoading,
    disabled,
    onClick,
  } = props;

  const buttonColorStyles = useMemo(() => {
    switch (type) {
      case TagTypesEnum.secundary:
        return styles['button-secundary'];

      case TagTypesEnum.tertiary:
        return styles['button-tertiary'];

      case TagTypesEnum.link:
        return styles['button-link'];

      default:
        return styles['button-primary'];
    }
  }, [type]);

  const buttonSizeStyles = useMemo(() => {
    switch (size) {
      case SizeTypesEnum.puffy:
        return styles['button-puffy'];

      case SizeTypesEnum.small:
        return styles['button-small'];

      case SizeTypesEnum.xsmall:
        return styles['button-xsmall'];

      default:
        return styles['button-normal'];
    }
  }, [size]);

  return (
    <button
      onClick={onClick}
      className={`${styles.btn} ${buttonColorStyles} ${buttonSizeStyles}`}
      disabled={disabled}
      aria-label="button-component"
    >
      {iconLeft ? (
        <IconComponent
          icon="arrow-leftw-left"
          size={18}
          data-testid="icon-button"
        />
      ) : (
        <span />
      )}
      {!isLoading ? (
        children
      ) : (
        <IconComponent
          icon="spinner"
          size={18}
          className={styles['button-loader']}
          data-testid="loader-button"
        />
      )}
      {iconRight ? (
        <IconComponent icon="arrow-right" size={18} data-testid="icon-button" />
      ) : (
        <span />
      )}
    </button>
  );
}

const ButtonComponent = memo(Component);

export {ButtonComponent};
