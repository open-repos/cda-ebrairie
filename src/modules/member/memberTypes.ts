export type createMemberProps = {
  firstName?: string;
  lastName?: string;
  email: string;
  password: string;
  isAdmin: boolean;
};

export type loginProps = {
  email: string;
  password: string;
};
