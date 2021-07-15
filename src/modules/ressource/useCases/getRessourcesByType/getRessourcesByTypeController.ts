import { GetRessourcesByType } from './getRessourcesByType'
import { Request, Response } from 'express'

export class GetRessourcesByTypeController {
    private useCase: GetRessourcesByType

    constructor(getRessourcesByType: GetRessourcesByType) {
        this.useCase = getRessourcesByType
    }

    public async execute(req: Request, res: Response) {
        const type = req.params.type

        if (!type) {
            return res.status(400).json({
                error: {
                    message: "Type's id is required"
                }
            })

        } 

        const result = await this.useCase.getRessourcesByType(type)

        console.log('Controller ressource result', result)

        return res.status(200).json(result)
    }
}