import { MemberRepo } from "../../memberRepo";
import { loginProps } from "../../memberTypes";
import argon2 from "argon2";
import { sign } from "jsonwebtoken";
import { JWT_PASSPHRASE } from "../../../../constant";

//Equivalent to a specific service in a CRUD API
export class Login {
  private memberRepo: MemberRepo;

  constructor(memberRepo: MemberRepo) {
    this.memberRepo = memberRepo;
  }

  //This is what our use case will do
  public async execute(props: loginProps) {
    try {
      const { email, password } = props;
      console.log("email : ", email);
      console.log("password : ", password);

      const member = await this.memberRepo.getMemberByEmail(email);

      if (!member) {
        return {
          success: false,
          message: "Email or password missmatch",
        };
      }

      console.log("password member in database", member.password);
      console.log("password in body", password);

      const passwordMatches = await argon2.verify(member.password, password);
      console.log("passwordMatches", passwordMatches);

      if (!passwordMatches) {
        return {
          success: false,
          message: "Email or password missmatch",
        };
      }

      //Création de notre JWT token
      const jwtToken = sign(
        { id: member.id, isAdmin: member.isAdmin },
        JWT_PASSPHRASE
      );
      console.log("TOKEN", jwtToken);

      return {
        success: true,
        payload: {
          member,
          token: jwtToken,
        },
      };
    } catch (e) {
      console.log("error :", e);
      return {
        success: false,
        message: e,
      };
    }
  }
}
