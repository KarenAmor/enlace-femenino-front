import {render, renderHook} from '@testing-library/react';
import {InputField} from './';
import {useForm} from 'react-hook-form';

type FormValues = {
  field: string;
};

describe('Input Field', () => {
  test('should render input field', () => {
    const {result, unmount} = renderHook(() =>
      useForm<Partial<FormValues>>({
        defaultValues: {
          field: '',
        },
        mode: 'all',
      })
    );

    render(<InputField control={result.current.control} name="field" />);

    unmount();
  });
});
