import { GetAuthorById } from './getAuthorById'
import { Request, Response } from 'express'

export class GetAuthorByIdController {
    private useCase: GetAuthorById

    constructor(getAuthorById: GetAuthorById) {
        this.useCase = getAuthorById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Author's id is required"
                }
            })

        } 

        const result = await this.useCase.getAuthorById(id)

        console.log('Controller author result', result)

        return res.status(200).json(result)
    }
}