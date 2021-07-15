import { GetRessources } from './getRessources'
import { Request, Response } from 'express'

export class GetRessourcesController {
    private useCase: GetRessources

    constructor(getRessources: GetRessources) {
        this.useCase = getRessources
    }

    public async execute(_: Request, res: Response) {
        const ressources = await this.useCase.getRessources()
        console.log('Controller ressources result', ressources);

        return res.status(200).json(ressources)
    }
}