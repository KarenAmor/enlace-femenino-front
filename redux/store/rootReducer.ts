import {combineReducers} from '@reduxjs/toolkit';
import type {AnyAction} from 'redux';

import {ILoadingState, loadingReducer} from '@/redux/slice/loadingSlice';
import {IUserState, userReducer} from '@/redux/slice/userSlice';

export interface IRootState {
  loading: ILoadingState;
  user: IUserState;
}

const combinedRootReducer = combineReducers({
  loading: loadingReducer,
  user: userReducer,
});

const rootReducer = (
  state: ReturnType<typeof combinedRootReducer> | undefined,
  action: AnyAction
) => combinedRootReducer(state, action);

export {rootReducer};
