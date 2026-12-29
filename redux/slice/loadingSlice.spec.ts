import {IRootState} from '../store/rootReducer';
import {
  loadingReducer,
  handleLoading,
  loadingSlice,
  isLoadingStatus,
} from './loadingSlice';

describe('loading reducer', () => {
  it('should create slice', () => {
    const slice = loadingSlice;

    slice.getInitialState();

    expect(slice.name).toEqual('loading');
    expect(slice.getInitialState()).toEqual({isLoading: false});
  });

  it('should return the initial state when passed an empty action', () => {
    const initialState = undefined;
    const action = {type: ''};
    const result = loadingReducer(initialState, action);

    expect(result).toEqual({isLoading: false});
  });

  it('should set loading state if handleLoadign is called', () => {
    const initialState = undefined;
    const action = handleLoading(true);
    const result = loadingReducer(initialState, action);

    expect(result).toEqual({isLoading: true});
  });

  it('should allow set loading state if handleLoadign is called at different times', () => {
    const initialState = undefined;
    const action = handleLoading(true);
    let result = loadingReducer(initialState, action);

    expect(result).toEqual({isLoading: true});

    const secondAction = handleLoading(false);

    result = loadingReducer(result, secondAction);

    expect(result).toEqual({isLoading: false});
  });
});

describe('loading selectors', () => {
  it('should return the loading state', () => {
    const state = {
      loading: {
        isLoading: true,
      },
    };

    const result = isLoadingStatus(state as IRootState);

    expect(result).toBe(true);
  });
});
