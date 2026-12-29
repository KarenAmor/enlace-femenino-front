import {createSlice} from '@reduxjs/toolkit';
import {IRootState} from '../store/rootReducer';

export interface ILoadingState {
  isLoading: boolean;
}

const initialState: ILoadingState = {
  isLoading: false,
};

const loadingSlice = createSlice({
  name: 'loading',
  initialState,
  reducers: {
    handleLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

// Selectors
function isLoadingStatus(state: IRootState) {
  return state.loading.isLoading;
}

const {actions, reducer} = loadingSlice;

const {handleLoading} = actions;

export {
  isLoadingStatus,
  handleLoading,
  loadingSlice,
  reducer as loadingReducer,
};
