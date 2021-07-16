import { GetLocationByRessource } from './getLocationByRessource'
import { Request, Response } from 'express'

export class GetLocationByRessourceController {
    private useCase: GetLocationByRessource

    constructor(getLocationByRessource: GetLocationByRessource) {
        this.useCase = getLocationByRessource
    }

    public async execute(req: Request, res: Response) {
        const ressource = req.params.ressource

        if (!ressource) {
            return res.status(400).json({
                error: {
                    message: "Ressource's id is required"
                }
            })

        } 

        const result = await this.useCase.getLocationByRessource(ressource)

        console.log('Controller ressource result', result)

        return res.status(200).json(result)
    }
}