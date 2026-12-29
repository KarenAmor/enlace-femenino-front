import {
  userReducer,
  handleUser,
  getMemoizedUser,
  userSelector,
  userSlice,
} from './userSlice';
import {IRootState} from '../store/rootReducer';

const user = {id: '1', name: 'John', email: 'john@example.com'};
describe('user reducer', () => {
  it('should create slice', () => {
    const slice = userSlice;

    slice.getInitialState();

    expect(slice.name).toEqual('user');
    expect(slice.getInitialState()).toEqual({user: undefined});
  });

  it('should return the initial state when passed an empty action', () => {
    const initialState = undefined;
    const action = {type: ''};
    const result = userReducer(initialState, action);

    expect(result).toEqual({user: undefined});
  });

  it('should set user state if handleLoadign is called', () => {
    const initialState = undefined;
    const action = handleUser(user);
    const result = userReducer(initialState, action);

    expect(result).toEqual({user});
  });

  it('should allow set user state if handleLoadign is called at different times', () => {
    const initialState = undefined;
    const action = handleUser(user);
    let result = userReducer(initialState, action);

    expect(result).toEqual({user});

    const secondAction = handleUser(undefined);

    result = userReducer(result, secondAction);

    expect(result).toEqual({user: undefined});
  });
});

describe('user selectors', () => {
  it('should return the user state', () => {
    const mockUser = {
      user,
    };

    const result = userSelector({user: mockUser} as IRootState);

    expect(result).toBe(user);
  });
});

describe('user memoized selectors', () => {
  it('should return memoized user state', () => {
    const mockUser = {
      user,
    };

    const mockUserRegistered = {
      ...user,
      isRegistered: true,
    };

    const result = getMemoizedUser({user: mockUser} as IRootState);

    expect(result).toStrictEqual(mockUserRegistered);
  });

  it('should not compute again with the same state', () => {
    const mockUser = {
      user,
    };

    getMemoizedUser({user: mockUser} as IRootState);
    expect(getMemoizedUser.recomputations()).toEqual(1);
    getMemoizedUser({user: mockUser} as IRootState);
    getMemoizedUser({user: mockUser} as IRootState);
    getMemoizedUser({user: mockUser} as IRootState);
    getMemoizedUser({user: mockUser} as IRootState);
    expect(getMemoizedUser.recomputations()).toEqual(1);
  });

  it('should not compute again with the same state', () => {
    const mockUser = {
      user,
    };

    getMemoizedUser({user: mockUser} as IRootState);
    expect(getMemoizedUser.recomputations()).toEqual(1);

    mockUser.user = {id: '2', name: 'Jane', email: 'jane@example.com'};

    getMemoizedUser({user: mockUser} as IRootState);
    expect(getMemoizedUser.recomputations()).toEqual(2);
  });
});
