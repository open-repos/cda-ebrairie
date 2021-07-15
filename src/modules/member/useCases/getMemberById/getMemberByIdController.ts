import { GetMemberById } from './getMemberById'
import { Request, Response } from 'express'

export class GetMemberByIdController {
    private useCase: GetMemberById

    constructor(getMemberById: GetMemberById) {
        this.useCase = getMemberById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Member's id is required"
                }
            })

        } 

        const result = await this.useCase.getMemberById(id)

        console.log('Controller member result', result)

        return res.status(200).json(result)
    }
}