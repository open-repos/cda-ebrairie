import { CreateMember } from "./createMember";
import { Request, Response } from "express";

//DTO
import { RequestCreateMemberDto } from "./createMemberDto";

//Controller
export class CreateMemberController {
  private useCase: CreateMember;

  constructor(createMember: CreateMember) {
    this.useCase = createMember;
  }

  public async execute(req: Request, res: Response) {
    // body {
    //     email:"qsdqsd@qsdqs.com"
    //     password:"*******"
    // }
    const { firstName, lastName, email, password } = req.body;
    const requestMemberDto = new RequestCreateMemberDto(req.body);

    const dtoErrors = await requestMemberDto.isValid(requestMemberDto);

    if (!!dtoErrors) {
      return res.status(400).json(dtoErrors);
    }

    try {
      const result = await this.useCase.execute({
        firstName,
        lastName,
        email,
        password,
        isAdmin: false,
      });

      if (!result.success) {
        return res.status(400).json(result.message);
      }

      console.log("result", result);

      return res.status(201).json();
    } catch (err) {
      console.log("create controllers errors :", err);
    }
  }
}
