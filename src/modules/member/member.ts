interface IMember {
  id: number;
  lastName: string;
  firstName: string;
  email: string;
  password: string;
  isAdmin: boolean;
}

export type MemberProps = {
  id: number;
  lastName: string;
  firstName: string;
  email: string;
  password: string;
  isAdmin: boolean;
};

export class Member implements IMember {
  public id: number;
  public lastName: string;
  public firstName: string;
  public email: string;
  public password: string;
  public isAdmin: boolean;

  constructor(props: MemberProps) {
    this.id = props.id;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.email = props.email;
    this.password = props.password;
    this.isAdmin = props.isAdmin;
  }
}
