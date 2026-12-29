import {
  RenderHookResult,
  act,
  cleanup,
  renderHook,
} from '@testing-library/react';
import {useWindowSize} from './useWindowSize';

type HookResult = RenderHookResult<
  {
    width: number | undefined;
    height: number | undefined;
  },
  undefined
>;

describe('useWindowSize', () => {
  let hook: HookResult | undefined;

  afterEach(() => {
    cleanup();
    hook = undefined;
  });
  test('should return status', async () => {
    await act(async () => {
      hook = renderHook(() => useWindowSize());
    });

    const {result, unmount} = hook as HookResult;

    expect(result.current.width).toBe(0);
    expect(result.current.height).toBe(0);

    unmount();
  });
});
