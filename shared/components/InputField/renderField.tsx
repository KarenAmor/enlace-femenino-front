'use client';

import {forwardRef} from 'react';
import {
  ControllerFieldState,
  ControllerRenderProps,
  FieldValues,
  UseFormStateReturn,
} from 'react-hook-form';
import {IconComponent} from '../IconComponent';
import styles from './InputField.module.css';
import {TextComponent} from '../TextComponent';
import {InputFieldProps} from '.';
import {useInputField} from './useInputField';

interface FieldProps extends Omit<InputFieldProps, 'control'> {
  field: ControllerRenderProps<FieldValues, string>;
  fieldState: ControllerFieldState;
  formState: UseFormStateReturn<FieldValues>;
}

export const RenderField = forwardRef(
  (props: FieldProps, ref: React.Ref<HTMLInputElement>) => {
    const {
      name,
      label,
      type = 'string',
      iconTitle,
      iconLeft,
      iconRight,
      helpText,
      setModified,
      placeholder,
      onClickIcon,
      disabled,
      errorVisible,
      field,
      fieldState,
    } = props;
    const {value, onChange, onBlur} = field;
    const {error} = fieldState;

    const {
      isFilled,
      borderClassName,
      handleBlur,
      handleChange,
      handleFocus,
      helperMessage,
      handleClickIcon,
      handleClearFromIcon,
      domLoaded,
    } = useInputField({
      setModified,
      onChange,
      onBlur,
      onClickIcon,
      disabled,
      errorVisible,
      error,
      helpText,
      value,
    });

    return (
      <div
        className={styles['input-container']}
        data-testid="input-field-render"
      >
        {(label || iconTitle) && (
          <div className={styles['input-label']}>
            {label && (
              <label htmlFor={name}>
                <TextComponent type="b3">{label}</TextComponent>
              </label>
            )}
            {iconTitle && (
              <IconComponent
                icon="question-circle-line"
                size={24}
                className={styles.icon}
                data-testid="input-icon-title"
              />
            )}
          </div>
        )}
        <section
          className={`${styles[borderClassName]} ${styles['input-body']}`}
        >
          {iconLeft && (
            <IconComponent
              icon={isFilled ? 'check-small' : iconLeft}
              size={isFilled ? 32 : 24}
              className={`${styles['icon-left']} ${
                isFilled ? styles['icon-check'] : ''
              }`}
              data-testid="input-icon"
            />
          )}
          {domLoaded && (
            <input
              data-testid={`input-${name}`}
              name={name}
              ref={ref}
              type={type}
              placeholder={placeholder}
              onBlur={handleBlur}
              onChange={handleChange}
              onFocus={handleFocus}
              defaultValue={value}
              className={`${iconLeft ? styles.left : styles.default} ${
                iconRight ? styles.right : styles.default
              }`}
              aria-invalid={error ? 'true' : 'false'}
            />
          )}
          {iconRight && (
            <IconComponent
              icon={typeof iconRight === 'boolean' ? 'error' : iconRight}
              onClick={onClickIcon ? handleClickIcon : handleClearFromIcon}
              size={24}
              className={`${styles['icon-right']} pointer`}
              data-testid="input-icon"
            />
          )}
        </section>
        {helperMessage ? (
          <div
            className={`${
              helperMessage.isError ? styles['helper-error'] : ''
            } ${styles['helper-text']}`}
            data-testid="input-help-text"
          >
            <IconComponent icon="info-solid" size={15} />
            <TextComponent type="b3">{helperMessage.message}</TextComponent>
          </div>
        ) : null}
      </div>
    );
  }
);

RenderField.displayName = 'RenderField';
