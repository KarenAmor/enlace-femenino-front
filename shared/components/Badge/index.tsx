'use client';

import {useMemo} from 'react';
import styles from './Badge.module.css';
import {TextComponent} from '../TextComponent';

type BadgeProps = {
  text: string;
  status?: 'primary' | 'success' | 'error' | 'warning' | 'info';
};

export function Badge({text, status = 'primary'}: BadgeProps) {
  const badgeStyle = useMemo(() => {
    if (status === 'primary') return styles['badge-primary'];

    return '';
  }, [status]);

  return (
    <div
      className={`${styles['badge-base']} ${badgeStyle}`}
      aria-label="badge-component"
    >
      <TextComponent type="b2">{text}</TextComponent>
    </div>
  );
}
