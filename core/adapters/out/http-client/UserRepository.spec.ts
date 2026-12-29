import {AxiosResponse, InternalAxiosRequestConfig} from 'axios';
import {API} from '../../config/http/Client';
import {UserRepository} from './UserRepository';
import {User} from '@/core/domain/model/users/User';

jest.mock('../../config/http/Client');

describe('UserAdapter', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('getUserByID should return the user with the specified id', async () => {
    const id = '1';

    const expectedUser: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
    };

    const response: AxiosResponse<User> = {
      data: expectedUser,
      status: 200,
      statusText: 'Ok',
      headers: {},
      config: {} as InternalAxiosRequestConfig<unknown>,
    };

    jest.spyOn(API, 'get').mockResolvedValue(response);

    const UserRepositoryAdapter = new UserRepository();

    const result = await UserRepositoryAdapter.getUserByID(id);

    expect(result).toEqual(expectedUser);
    expect(API.get).toHaveBeenCalledTimes(1);
    expect(API.get).toHaveBeenCalledWith(`/users/${id}`);
  });

  it('should throw an error when an error occurs during the request', async () => {
    // Arrange
    const id = '123';
    const mockErrorMessage =
      "TypeError: Cannot read properties of undefined (reading 'id')";
    jest.spyOn(API, 'get').mockResolvedValue(new Error(mockErrorMessage));

    const userRepositoryAdapter = new UserRepository();

    // Act
    const result = userRepositoryAdapter.getUserByID(id);

    // Assert
    await expect(result).rejects.toThrow(mockErrorMessage);
    expect(API.get).toHaveBeenCalledTimes(1);
    expect(API.get).toHaveBeenCalledWith(`/users/${id}`);
  });

  it('should create a user when createUser is called', async () => {
    // Arrange
    const expectedUser = {
      id: '123',
      name: 'John Doe',
      email: 'johndoe@example.com',
    };

    const user = {
      id: '123',
      name: 'John Doe',
      email: 'johndoe@example.com',
    };

    const response: AxiosResponse<User> = {
      data: expectedUser,
      status: 200,
      statusText: 'Ok',
      headers: {},
      config: {} as InternalAxiosRequestConfig<unknown>,
    };

    jest.spyOn(API, 'post').mockResolvedValue(response);
    const userRepositoryAdapter = new UserRepository();

    // Act
    const result = await userRepositoryAdapter.createUser(user);

    // Assert
    expect(result).toEqual(expectedUser);
    expect(API.post).toHaveBeenCalledTimes(1);
    expect(API.post).toHaveBeenCalledWith('/users', user);
  });

  it('should throw an error when an error occurs during the request', async () => {
    // Arrange
    const user = {
      id: '123',
      name: 'John Doe',
      email: 'johndoe@example.com',
    };

    const mockErrorMessage =
      "TypeError: Cannot read properties of undefined (reading 'id')";

    jest.spyOn(API, 'post').mockResolvedValue(new Error(mockErrorMessage));

    const userRepositoryAdapter = new UserRepository();

    // Act
    const result = userRepositoryAdapter.createUser(user);

    // Assert
    await expect(result).rejects.toThrow(mockErrorMessage);
    expect(API.post).toHaveBeenCalledTimes(1);
    expect(API.post).toHaveBeenCalledWith('/users', user);
  });

  it('should return users when getUsers is called without filters', async () => {
    // Arrange
    const filters = {};

    const expectedUsers = [
      {
        id: '1',
        name: 'John Doe',
        email: 'johndoe@example.com',
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'janesmith@example.com',
      },
    ];

    const response: AxiosResponse<User[]> = {
      data: expectedUsers,
      status: 200,
      statusText: 'Ok',
      headers: {},
      config: {} as InternalAxiosRequestConfig<unknown>,
    };

    jest.spyOn(API, 'get').mockResolvedValue(response);
    const userRepositoryAdapter = new UserRepository();

    // Act
    const result = await userRepositoryAdapter.getUsers(filters);

    // Assert
    expect(result).toEqual(expectedUsers);
    expect(API.get).toHaveBeenCalledTimes(1);
    expect(API.get).toHaveBeenCalledWith('/users');
  });

  it('should return filtered users when getUsers is called with filters', async () => {
    // Arrange
    const filters = {
      name: 'John',
      email: 'john@example.com',
    };
    const expectedUsers = [
      {
        id: '1',
        name: 'John Doe',
        email: 'johndoe@example.com',
      },
    ];

    const response: AxiosResponse<User[]> = {
      data: expectedUsers,
      status: 200,
      statusText: 'Ok',
      headers: {},
      config: {} as InternalAxiosRequestConfig<unknown>,
    };

    jest.spyOn(API, 'get').mockResolvedValue(response);
    const userRepositoryAdapter = new UserRepository();

    // Act
    const result = await userRepositoryAdapter.getUsers(filters);

    // Assert
    expect(result).toEqual(expectedUsers);
    expect(API.get).toHaveBeenCalledTimes(1);
    expect(API.get).toHaveBeenCalledWith(
      '/users?name=John&email=john%40example.com'
    );
  });

  it('should return filtered users when getUsers is called with filter email', async () => {
    // Arrange
    const filters = {
      email: 'john@example.com',
    };
    const expectedUsers = [
      {
        id: '1',
        name: 'John Doe',
        email: 'johndoe@example.com',
      },
    ];

    const response: AxiosResponse<User[]> = {
      data: expectedUsers,
      status: 200,
      statusText: 'Ok',
      headers: {},
      config: {} as InternalAxiosRequestConfig<unknown>,
    };

    jest.spyOn(API, 'get').mockResolvedValue(response);
    const userRepositoryAdapter = new UserRepository();

    // Act
    const result = await userRepositoryAdapter.getUsers(filters);

    // Assert
    expect(result).toEqual(expectedUsers);
    expect(API.get).toHaveBeenCalledTimes(1);
    expect(API.get).toHaveBeenCalledWith('/users?email=john%40example.com');
  });

  it('should throw an error when an error occurs during the request', async () => {
    // Arrange
    const mockErrorMessage =
      "TypeError: Cannot read properties of undefined (reading 'map')";
    jest.spyOn(API, 'get').mockResolvedValue(new Error(mockErrorMessage));

    const userRepositoryAdapter = new UserRepository();

    // Act
    const result = userRepositoryAdapter.getUsers({});

    // Assert
    await expect(result).rejects.toThrow(mockErrorMessage);
    expect(API.get).toHaveBeenCalledTimes(1);
    expect(API.get).toHaveBeenCalledWith('/users');
  });
});
