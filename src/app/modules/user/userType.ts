export type createUserProps = {
  firstName?: string;
  lastName?: string;
  userName: string;
  email: string;
  password: string;
};

export type loginUserProps = {
  email: string;
  password: string;
};
