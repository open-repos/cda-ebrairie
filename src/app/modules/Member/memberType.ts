export type createMemberProps = {
  firstName?: string;
  lastName?: string;
  userName: string;
  email: string;
  password: string;
  isAdmin: boolean;
};

export type loginMemberProps = {
  email: string;
  password: string;
};
