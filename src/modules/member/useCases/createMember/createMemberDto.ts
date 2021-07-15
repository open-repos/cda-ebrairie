import {
  MinLength,
  MaxLength,
  IsString,
  IsDefined,
  IsEmail,
} from "class-validator";
import { AbstractDto } from "../../../../common/abstractDto";

export interface IRequestCreateMemberDto {
  lastName: string;
  firstName: string;
  email: string;
  password: string;
}

export class RequestCreateMemberDto
  extends AbstractDto
  implements IRequestCreateMemberDto
{
  //-------------FIELD-------------
  @IsEmail()
  @IsDefined({ message: "Email is required" })
  @IsString({
    message: "Email must be a string",
  })
  public email: string;

  //-------------FIELD-------------
  @IsDefined({ message: "Password is required" })
  @MinLength(3, {
    message: "Password is too short",
  })
  @MaxLength(15, {
    message: "Password is too long",
  })
  @IsString({ message: "Password must be a string" })
  public password: string;
  //-------------FIELD-------------

  @IsDefined({ message: "Last Name is required" })
  @IsString({
    message: "Last Name must be a string",
  })
  public lastName: string;
  //-------------FIELD-------------

  @IsDefined({ message: "First Name is required" })
  @IsString({
    message: "First Name must be a string",
  })
  public firstName: string;

  constructor(props: IRequestCreateMemberDto) {
    super();

    const { firstName, lastName, email, password } = props;

    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.password = password;
  }
}
