// Interface to load env variables
// Note these variables can possibly be undefined
// as someone could skip these varibales or not setup a .env file at all

type ENV = NodeJS.ProcessEnv;

interface Config {
  API_URL: string;
  STORE_SECRET_KEY: string;
  LOCALE: string;
}

// Set up process.env as ENV interface
const getConfig = (): ENV => {
  const envVars = {
    NODE_ENV: process.env.NODE_ENV,
  };

  return {
    ...envVars,
    API_URL: process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL,
    LOCALE: process.env.NEXT_PUBLIC_LOCALE ?? process.env.LOCALE,
    STORE_SECRET_KEY:
      process.env.NEXT_PUBLIC_STORE_SECRET_KEY ?? process.env.STORE_SECRET_KEY,
  };
};

// Throwing an Error if any field was undefined we don't
// want our app to run if it can't connect to DB and ensure
// that these fields are accessible. If all is good return
// it as Config which just removes the undefined from our type
// definition.

const getSanitzedConfig = (config: ENV): Config => {
  for (const [key, value] of Object.entries(config)) {
    if (value === undefined) {
      throw new Error(`Missing key ${key} in config.env`);
    }
  }
  return config as unknown as Config;
};

const config = getConfig();

const sanitizedConfig = getSanitzedConfig(config);

export {getSanitzedConfig, sanitizedConfig};
