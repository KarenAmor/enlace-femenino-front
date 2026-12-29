interface UserCreatedCommand {
  id: string;
  name: string;
  email: string;
}

interface UserFilterCommand {
  filters: {
    name?: string;
    email?: string;
  };
}

interface UserIDCommand {
  id: string;
}

interface UserNameCommend {
  name: string;
}

interface UserEmailCommand {
  email: string;
}

export type {
  UserCreatedCommand,
  UserFilterCommand,
  UserIDCommand,
  UserNameCommend,
  UserEmailCommand,
};
