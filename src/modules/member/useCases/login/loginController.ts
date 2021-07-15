import { Login } from "./login";
import { Request, Response } from "express";
import { RequestLoginDto } from "./loginDto";

export class LoginController {
  private useCase: Login;

  constructor(useCase: Login) {
    this.useCase = useCase;
  }

  async execute(req: Request, res: Response): Promise<void | any> {
    try {
      const requestMemberDto = new RequestLoginDto(req.body);
      const dtoErrors = await requestMemberDto.isValid(requestMemberDto);

      if (!!dtoErrors) {
        return res.status(400).json(dtoErrors);
      }

      const result = await this.useCase.execute(req.body);

      if (!result.success) {
        return res.status(400).json(result.message);
      }

      let data;

      if (result.payload) {
        const { id, password, ...memberWithoutPasswordAndId } =
          result.payload.member;
        console.log(
          "member controller without id and password",
          memberWithoutPasswordAndId
        );
        data = memberWithoutPasswordAndId;
      }

      // res.cookie(
      //     "access_token",
      //     user.accessToken,
      //     { maxAge: 900000, httpOnly: true }
      // );

      return res
        .send({ token: result.payload?.token, member: result.payload?.member })
        .status(200)
        .json(data);

      // res.cookie(
      //     "refresh_token",
      //     user.refreshToken,
      //     { maxAge: 900000, httpOnly: true }
      // );

      // const { refreshToken, accessToken, ...userWithoutAccessAndRefreshToken } = user
    } catch (err) {
      //If something went wrong
      //Notify the client by throwing a correct status
      //Default controller error
    }
  }
}
