'use client';

import {IconComponent} from '../IconComponent';
import {TextComponent} from '../TextComponent';

import styles from './Loader.module.css';
import Image from 'next/image';

type LoaderProps = {
  processing?: boolean;
};

export function Loader({processing = true}: LoaderProps) {

  return (
    <>
      <div
        className={`${styles.wrapper} ${
          processing ? styles['wrapper-default'] : styles['wrapper-with-logo']
        }`}
        aria-label="Loading..."
      />
      <div className={styles.loader}>
        <div
          className={`${styles.inner} ${
            processing ? styles['inner-default'] : ''
          }`}
        >
          {processing ? (
            <>
              <IconComponent
                icon="spinner"
                size={48}
                className={styles.spinner}
              />
              <TextComponent type="b3">
                Loading...
              </TextComponent>
            </>
          ) : (
            <Image
              src="/processing.svg"
              alt="Logo loader"
              width={200}
              height={200}
              className={styles['with-logo']}
            />
          )}
        </div>
      </div>
    </>
  );
}
