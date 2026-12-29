import {getSanitzedConfig} from '../config';

describe('enviroiment vars satinized config', () => {
  const originalEnv = process.env;

  afterEach(() => {
    process.env = originalEnv;
  });

  it('should return the config object with all the env variables', async () => {
    const config: NodeJS.ProcessEnv = {
      API_URL: 'some-api-url',
      STORE_SECRET_KEY: 'some-store-secret',
      NODE_ENV: 'development',
    };

    const satinizedVars = getSanitzedConfig(config);

    expect(satinizedVars).toEqual({
      API_URL: 'some-api-url',
      STORE_SECRET_KEY: 'some-store-secret',
      NODE_ENV: 'development',
    });
  });

  it('should return the config object with all the env variables in server side', async () => {
    process.env = {
      ...originalEnv,
      NEXT_PUBLIC_API_URL: undefined,
      NEXT_PUBLIC_STORE_SECRET_KEY: undefined,
    };

    const config: NodeJS.ProcessEnv = {
      API_URL: 'some-api-url',
      STORE_SECRET_KEY: 'some-store-secret',
      NODE_ENV: 'development',
    };

    const satinizedVars = getSanitzedConfig(config);

    expect(satinizedVars).toEqual(config);
  });

  it('should throw an error if any of the env variables are missing', () => {
    const config: NodeJS.ProcessEnv = {
      API_URL: 'some-api-url',
      STORE_SECRET_KEY: 'some-store-secret',
      NODE_ENV: 'development',
    };

    expect(() =>
      getSanitzedConfig({...config, STORE_SECRET_KEY: undefined})
    ).toThrow('Missing key STORE_SECRET_KEY in config.env');
  });
});
