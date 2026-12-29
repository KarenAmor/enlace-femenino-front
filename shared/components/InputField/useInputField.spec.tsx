import {
  RenderHookResult,
  cleanup,
  renderHook,
  act,
} from '@testing-library/react';
import {useInputField, InputFieldHookProps} from './useInputField';
import {ChangeEvent} from 'react';

type HookResult = RenderHookResult<
  {
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleBlur: () => void;
    handleFocus: () => void;
    handleClickIcon: () => void;
    handleClearFromIcon: () => void;
    borderClassName: string;
    helperMessage: {
      isError: boolean;
      message: string;
    } | null;
    isFilled: boolean;
    isFocus: boolean;
  },
  InputFieldHookProps
>;

describe('TextComponent', () => {
  let hook: HookResult | undefined;

  afterEach(() => {
    cleanup();
    hook = undefined;
  });

  test('should return props', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: '',
        })
      );
    });

    const {result} = hook as HookResult;
    const {current} = result;
    const {
      handleChange,
      handleBlur,
      handleFocus,
      handleClickIcon,
      borderClassName,
      helperMessage,
      isFilled,
      isFocus,
    } = current;

    expect(isFilled).toBe(false);
    expect(isFocus).toBe(false);
    expect(helperMessage).toBe(null);
    expect(handleClickIcon).toBeInstanceOf(Function);
    expect(borderClassName).toEqual('border-default');
    expect(handleFocus).toBeInstanceOf(Function);
    expect(handleBlur).toBeInstanceOf(Function);
    expect(handleChange).toBeInstanceOf(Function);
  });

  test('should return active border', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: '',
        })
      );
    });

    const {result} = hook as HookResult;

    await act(async () => {
      result.current.handleFocus();
    });

    expect(result.current.borderClassName).toEqual('border-active');
  });

  test('should return filled border', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: 'value',
        })
      );
    });

    const {result} = hook as HookResult;

    await act(async () => {
      result.current.handleBlur();
    });

    expect(result.current.borderClassName).toEqual('border-filled');
  });

  test('should return filled border', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: 'value',
          disabled: true,
        })
      );
    });

    const {result} = hook as HookResult;

    expect(result.current.borderClassName).toEqual('border-disabled');
  });

  test('should return error border', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: '',
          error: {type: 'required', message: 'error'},
        })
      );
    });

    const {result} = hook as HookResult;

    expect(result.current.borderClassName).toEqual('border-error');
  });

  test('should return helper text', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: '',
          helpText: 'help text',
        })
      );
    });

    const {result} = hook as HookResult;

    expect(result.current.helperMessage).toEqual({
      isError: false,
      message: 'help text',
    });
  });

  test('should return helper error text', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: '',
          error: {type: 'required', message: 'error'},
        })
      );
    });

    const {result} = hook as HookResult;

    expect(result.current.helperMessage).toEqual({
      isError: true,
      message: 'error',
    });
  });

  test('should call icon function if this is provided', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();
    const onClickIcon = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: 'value',
          onClickIcon,
        })
      );
    });

    const {result} = hook as HookResult;

    await act(async () => {
      result.current.handleClickIcon();
    });

    expect(onClickIcon).toHaveBeenCalled();
  });

  test('should call setModified function if this is provided', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();
    const setModified = jest.fn();

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: 'value',
          setModified,
        })
      );
    });

    const {result} = hook as HookResult;

    await act(async () => {
      result.current.handleClearFromIcon();
    });

    expect(setModified).toHaveBeenCalledWith(false);
  });

  test('should call onChange function when input value has benn changed', async () => {
    const onBlur = jest.fn();
    const onChange = jest.fn();
    const setModified = jest.fn();

    const event = {
      target: {
        value: 'new value',
      },
    };

    await act(async () => {
      hook = renderHook(() =>
        useInputField({
          onBlur,
          onChange,
          value: '',
          setModified,
        })
      );
    });

    const {result} = hook as HookResult;

    await act(async () => {
      result.current.handleChange(
        event as unknown as ChangeEvent<HTMLInputElement>
      );
    });

    expect(setModified).toHaveBeenCalledWith(true);
    expect(onChange).toHaveBeenCalledWith('new value');
  });
});
