import {createSelector, createSlice} from '@reduxjs/toolkit';
import {IRootState} from '../store/rootReducer';
import {User} from '@/core/domain/model/users/User';

export interface IUserState {
  user?: User;
}

const initialState: IUserState = {
  user: undefined,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    handleUser: (state, action) => {
      state.user = action.payload;
    },
  },
});

// Selectors
function userSelector(state: IRootState) {
  return state.user.user;
}

// Use memoized selectors to avoid unnecessary re-renders
const getMemoizedUser = createSelector(
  (state: IRootState) => state.user.user,
  user => {
    return {
      ...user,
      isRegistered: true,
    };
  }
);

const {actions, reducer} = userSlice;

const {handleUser} = actions;

export {
  userSelector,
  getMemoizedUser,
  handleUser,
  userSlice,
  reducer as userReducer,
};
