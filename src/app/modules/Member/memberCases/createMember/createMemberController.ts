import { CreateMember } from "./createMember";
import { Request, Response } from "express";
import { validate } from "class-validator";

//DTO
import { RequestCreateMemberDto } from "./createMember";

//Controller
export class CreateMemberController {
  private memberCase: CreateMember;

  constructor(createMember: CreateMember) {
    this.memberCase = createMember;
  }

  public async execute(req: Request, res: Response) {
    // body {
    //     email:"qsdqsd@qsdqs.com"
    //     password:"*******"
    // }

    const requestMemberDto = new RequestCreateMemberDto(req.body);
    const errors = await validate(requestMemberDto);

    console.log("Request DTO create member errors : ", errors);

    const dtoErrors = await requestMemberDto.isValid(requestMemberDto);

    if (!!dtoErrors) {
      return res.status(400).json(dtoErrors);
    }

    try {
      const result = await this.memberCase.execute(req.body);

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
