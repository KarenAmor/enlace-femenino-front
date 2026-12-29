import {TextComponentProps} from '.';
import styles from './TextComponent.module.css';

type TextTypes = Omit<TextComponentProps, 'children' | 'type'>;

const satinizedPropsForClassNames = (props: TextComponentProps): TextTypes => {
  const updatedProps = {...props} as Partial<TextComponentProps>;

  delete updatedProps.children;
  delete updatedProps.type;

  return updatedProps;
};

const satinizedPropsForHTMLAttributes = (props: TextComponentProps) => {
  const updatedProps = {...props} as Partial<TextComponentProps>;

  delete updatedProps.children;
  delete updatedProps.bold;
  delete updatedProps.regular;
  delete updatedProps.thin;
  delete updatedProps.light;
  delete updatedProps.italic;
  delete updatedProps.underline;
  delete updatedProps.pointer;

  return updatedProps;
};

const textTypes = {
  d1: (props: TextComponentProps) => (
    <span
      className={`${styles.d1} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </span>
  ),
  d2: (props: TextComponentProps) => (
    <span
      className={`${styles.d2} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </span>
  ),
  d3: (props: TextComponentProps) => (
    <span
      className={`${styles.d3} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </span>
  ),
  d4: (props: TextComponentProps) => (
    <span
      className={`${styles.d4} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </span>
  ),
  h1: (props: TextComponentProps) => (
    <h1
      className={`${styles.h1} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </h1>
  ),
  h2: (props: TextComponentProps) => (
    <h2
      className={`${styles.h2} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </h2>
  ),
  h3: (props: TextComponentProps) => (
    <h3
      className={`${styles.h3} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </h3>
  ),
  h4: (props: TextComponentProps) => (
    <h4
      className={`${styles.h4} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </h4>
  ),
  h5: (props: TextComponentProps) => (
    <h5
      className={`${styles.h5} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </h5>
  ),
  h6: (props: TextComponentProps) => (
    <h6
      className={`${styles.h6} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </h6>
  ),
  b1: (props: TextComponentProps) => (
    <p
      className={`${styles.b1} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </p>
  ),
  b2: (props: TextComponentProps) => (
    <p
      className={`${styles.b2} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </p>
  ),
  b3: (props: TextComponentProps) => (
    <p
      className={`${styles.b3} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </p>
  ),
  link: (props: TextComponentProps) => (
    <span
      className={`${styles.link} ${listClassNames(
        satinizedPropsForClassNames(props)
      )}`}
      aria-label={props.type}
      {...satinizedPropsForHTMLAttributes(props)}
    >
      {props.children}
    </span>
  ),
};

function listClassNames(props: TextTypes) {
  const classNames = Object.entries(props).map(
    ([key, value]) => value && styles[key]
  );

  return classNames.length ? classNames.join(' ') : '';
}

export {textTypes};
