import { GetRessourceById } from './getRessourceById'
import { Request, Response } from 'express'

export class GetRessourceByIdController {
    private useCase: GetRessourceById

    constructor(getRessourceById: GetRessourceById) {
        this.useCase = getRessourceById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id
        console.log(id)

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Ressource's id is required"
                }
            })

        } 

        const result = await this.useCase.getRessourceById(id)

        console.log('Controller ressource result', result)

        return res.status(200).json(result)
    }
}