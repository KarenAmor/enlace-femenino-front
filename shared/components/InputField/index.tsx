'use client';

import {forwardRef, memo} from 'react';
import {Control, Controller, FieldValues} from 'react-hook-form';
import {RenderField} from './renderField';

export interface InputFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  control: Control<FieldValues, unknown>;
  name: string;
  label?: string;
  type?: string;
  iconTitle?: boolean;
  iconLeft?: string;
  iconRight?: boolean | string;
  helpText?: string;
  errorVisible?: boolean;
  onClickIcon?: () => void;
  setModified?: (payload: boolean) => void;
}

const Input = forwardRef(
  (props: InputFieldProps, ref: React.Ref<HTMLInputElement>) => {
    const {control, name} = props;

    return (
      <Controller
        name={name}
        control={control}
        render={({field, fieldState, formState}) => (
          <RenderField
            {...props}
            ref={ref}
            field={field}
            formState={formState}
            fieldState={fieldState}
          />
        )}
      />
    );
  }
);

Input.displayName = 'InputField';

const InputField = memo(Input);

export {InputField};
