import {combineReducers} from '@reduxjs/toolkit';
import type {AnyAction} from 'redux';

import assistantReducer, {
  type AssistantState,
} from '@/redux/slice/assistantSlice';
import {ILoadingState, loadingReducer} from '@/redux/slice/loadingSlice';
import {IUserState, userReducer} from '@/redux/slice/userSlice';

export interface IRootState {
  loading: ILoadingState;
  user: IUserState;
  assistant: AssistantState;
}

const combinedRootReducer = combineReducers({
  loading: loadingReducer,
  user: userReducer,
  assistant: assistantReducer,
});

const rootReducer = (
  state: ReturnType<typeof combinedRootReducer> | undefined,
  action: AnyAction
) => combinedRootReducer(state, action);

export {rootReducer};