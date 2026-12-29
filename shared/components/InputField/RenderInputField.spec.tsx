import {cleanup, render, renderHook} from '@testing-library/react';
import {RenderField} from './renderField';
import {
  ControllerRenderProps,
  FieldValues,
  useController,
  useForm,
} from 'react-hook-form';
import {useInputField} from './useInputField';

type FormValues = {
  field: string;
};

jest.mock('./useInputField');

const mockUseInputField = useInputField as jest.MockedFunction<
  typeof useInputField
>;

const mockReturnBase = {
  handleChange: jest.fn(),
  handleBlur: jest.fn(),
  handleFocus: jest.fn(),
  handleClickIcon: jest.fn(),
  handleClearFromIcon: jest.fn(),
  isFilled: false,
  isFocus: false,
  borderClassName: 'borderClassName',
  helperMessage: null,
  domLoaded: true,
};

describe('Input Field', () => {
  const renderHookForm = () => {
    const {
      result: {current},
      unmount: unmountForm,
    } = renderHook(() =>
      useForm<Partial<FormValues>>({
        defaultValues: {
          field: '',
        },
        mode: 'all',
      })
    );

    return {current, unmountForm};
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderControllerHook = (control: any) => {
    const {
      result: {
        current: {field, fieldState, formState},
      },
      unmount,
    } = renderHook(() =>
      useController<Partial<FormValues>>({
        name: 'field',
        control,
      })
    );

    return {field, fieldState, formState, unmount};
  };

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  test('should render input field', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, fieldState, formState, unmount} = renderControllerHook(
      current.control
    );

    mockUseInputField.mockReturnValueOnce(mockReturnBase);

    render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        fieldState={fieldState}
        formState={formState}
        name="field"
      />
    );

    unmountForm();
    unmount();
  });

  test('should render input field with label', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, fieldState, formState, unmount} = renderControllerHook(
      current.control
    );

    mockUseInputField.mockReturnValueOnce(mockReturnBase);

    const {getByText} = render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        fieldState={fieldState}
        formState={formState}
        name="field"
        label="test label"
      />
    );

    unmountForm();
    unmount();

    expect(getByText('test label')).toBeInTheDocument();
  });

  test('should render input field with iconTitle', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, fieldState, formState, unmount} = renderControllerHook(
      current.control
    );

    mockUseInputField.mockReturnValueOnce(mockReturnBase);

    const {getByTestId} = render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        fieldState={fieldState}
        formState={formState}
        name="field"
        iconTitle
      />
    );

    unmountForm();
    unmount();

    expect(getByTestId('input-icon-title')).toBeInTheDocument();
  });

  test('should render input field with icons', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, fieldState, formState, unmount} = renderControllerHook(
      current.control
    );

    mockUseInputField.mockReturnValueOnce(mockReturnBase);

    const {getAllByTestId} = render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        fieldState={fieldState}
        formState={formState}
        name="field"
        iconLeft="check-small"
        iconRight
      />
    );

    unmountForm();
    unmount();

    expect(getAllByTestId('input-icon').length).toEqual(2);
  });

  test('should render input field with rigth icon provided', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, fieldState, formState, unmount} = renderControllerHook(
      current.control
    );

    mockUseInputField.mockReturnValueOnce(mockReturnBase);

    const {getByTestId} = render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        fieldState={fieldState}
        formState={formState}
        name="field"
        iconRight="check-small"
      />
    );

    unmountForm();
    unmount();

    expect(getByTestId('input-icon').getAttribute('aria-label')).toEqual(
      'check-small'
    );
  });

  test('should render input field with label text', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, fieldState, formState, unmount} = renderControllerHook(
      current.control
    );
    mockUseInputField.mockReturnValueOnce({
      ...mockReturnBase,
      helperMessage: {isError: false, message: 'test help text'},
    });

    const {getByText} = render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        fieldState={fieldState}
        formState={formState}
        name="field"
        helpText="test help text"
      />
    );

    unmountForm();
    unmount();

    const helpText = getByText('test help text');

    expect(helpText).toBeInTheDocument();
  });

  test('should render input field with icons with state filled', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, fieldState, formState, unmount} = renderControllerHook(
      current.control
    );

    mockUseInputField.mockReturnValueOnce({...mockReturnBase, isFilled: true});

    const {getAllByTestId} = render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        fieldState={fieldState}
        formState={formState}
        name="field"
        iconLeft="error"
        iconRight
      />
    );

    unmountForm();
    unmount();

    const icon = getAllByTestId('input-icon')[0];

    expect(icon.getAttribute('aria-label')).toEqual('check-small');
  });

  test('should render input field with icons with error', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, formState, unmount} = renderControllerHook(current.control);

    mockUseInputField.mockReturnValueOnce({
      ...mockReturnBase,
      helperMessage: {isError: true, message: 'error'},
    });

    const {getByTestId} = render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        fieldState={{error: {field: {message: 'error'}}} as any}
        formState={formState}
        name="field"
      />
    );

    unmountForm();
    unmount();

    const input = getByTestId('input-field');
    expect(input.getAttribute('aria-invalid')).toEqual('true');

    const error = getByTestId('input-help-text');

    expect(error).toBeInTheDocument();
  });

  test('should call icon function', () => {
    const {current, unmountForm} = renderHookForm();
    const {field, fieldState, formState, unmount} = renderControllerHook(
      current.control
    );

    mockUseInputField.mockReturnValueOnce(mockReturnBase);

    const {getByTestId} = render(
      <RenderField
        field={field as ControllerRenderProps<FieldValues, string>}
        fieldState={fieldState}
        formState={formState}
        onClickIcon={jest.fn()}
        name="field"
        iconRight="check-small"
      />
    );

    unmountForm();
    unmount();

    expect(getByTestId('input-icon').getAttribute('aria-label')).toEqual(
      'check-small'
    );
  });
});
