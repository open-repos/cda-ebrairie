import { GetCategoryById } from './getCategoryById'
import { Request, Response } from 'express'

export class GetCategoryByIdController {
    private useCase: GetCategoryById

    constructor(getCategoryById: GetCategoryById) {
        this.useCase = getCategoryById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Category's id is required"
                }
            })

        } 

        const result = await this.useCase.getCategoryById(id)

        console.log('Controller category result', result)

        return res.status(200).json(result)
    }
}