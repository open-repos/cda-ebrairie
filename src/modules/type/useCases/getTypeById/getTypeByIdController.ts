import { GetTypeById } from './getTypeById'
import { Request, Response } from 'express'

export class GetTypeByIdController {
    private useCase: GetTypeById

    constructor(getTypeById: GetTypeById) {
        this.useCase = getTypeById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Type's id is required"
                }
            })

        } 

        const result = await this.useCase.getTypeById(id)

        console.log('Controller type result', result)

        return res.status(200).json(result)
    }
}