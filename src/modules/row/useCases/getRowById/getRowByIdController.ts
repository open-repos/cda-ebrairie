import { GetRowById } from './getRowById'
import { Request, Response } from 'express'

export class GetRowByIdController {
    private useCase: GetRowById

    constructor(getRowById: GetRowById) {
        this.useCase = getRowById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Row's id is required"
                }
            })

        } 

        const result = await this.useCase.getRowById(id)

        console.log('Controller row result', result)

        return res.status(200).json(result)
    }
}