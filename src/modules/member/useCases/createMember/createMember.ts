import { MemberRepo } from "../../memberRepo";
import { createMemberProps } from "../../memberTypes";
import argon2 from "argon2";

export class CreateMember {
  private memberRepo: MemberRepo;

  constructor(memberRepo: MemberRepo) {
    this.memberRepo = memberRepo;
  }

  public async execute(props: createMemberProps) {
    try {
      const memberAlreadyExists = await this.memberRepo.exists(props.email);

      if (memberAlreadyExists) {
        return {
          success: false,
          message: "User already exists",
          field: "email", //si erreur : cohérence avec les autres messages d'erreurs données par le dto
        };
      }

      const hashPassword = await argon2.hash(props.password);
      console.log("hashed password", hashPassword);

      props.password = hashPassword;

      await this.memberRepo.create(props);

      return {
        success: true,
        message: "Member is correctly created",
      };
    } catch (err) {
      return {
        success: false,
        message: err,
      };
    }
  }
}
