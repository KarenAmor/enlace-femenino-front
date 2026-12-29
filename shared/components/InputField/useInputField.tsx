'use client';

import {useEffect, useMemo, useState} from 'react';
import {FieldError} from 'react-hook-form';

export type InputFieldHookProps = {
  value: string | number;
  disabled?: boolean;
  error?: FieldError;
  errorVisible?: boolean;
  helpText?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  setModified?: (payload: boolean) => void;
  onClickIcon?: () => void;
};

export function useInputField({
  setModified,
  onChange,
  onBlur,
  onClickIcon,
  disabled,
  error,
  errorVisible = true,
  helpText,
  value,
}: InputFieldHookProps) {
  const [isFilled, setIsFilled] = useState(false);
  const [isFocus, setIsFocus] = useState(false);
  const [domLoaded, setDomLoaded] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setModified?.(true);

    onChange(e.target.value);
  };

  const handleBlur = () => {
    if (value) {
      setIsFilled(true);
      setIsFocus(false);
      onBlur();
    }
  };

  const handleFocus = () => {
    setIsFilled(false);
    setIsFocus(true);
  };

  const handleClickIcon = () => {
    onClickIcon?.();
  };

  const handleClearFromIcon = () => {
    onChange('');
    setModified?.(false);
    setIsFilled(false);
  };

  const borderClassName = useMemo(() => {
    let clasName = 'border-default';

    if (isFilled) clasName = 'border-filled';
    if (isFocus) clasName = 'border-active';
    if (disabled) clasName = 'border-disabled';
    if (error) clasName = 'border-error';

    return clasName;
  }, [disabled, error, isFilled, isFocus]);

  const helperMessage = useMemo(() => {
    if (errorVisible) {
      if (error?.message) {
        return {
          isError: true,
          message: error.message,
        };
      }
    }

    if (helpText) {
      return {
        isError: false,
        message: helpText,
      };
    }

    return null;
  }, [error, helpText, errorVisible]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDomLoaded(true);
  }, []);

  return {
    handleChange,
    handleBlur,
    handleFocus,
    handleClickIcon,
    handleClearFromIcon,
    borderClassName,
    helperMessage,
    isFilled,
    isFocus,
    domLoaded,
  };
}
