import { DeleteRessource } from './deleteRessource'
import { Request, Response } from 'express'

export class DeleteRessourceController{
    private useCase: DeleteRessource

    constructor(deleteRessource: DeleteRessource) {
        this.useCase = deleteRessource
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Ressource's id is required"
                }
            })
        }

        const results = await this.useCase.deleteRessource(id)
        console.log('Controller ressource result', results);

        res.status(200).json(results)
    }
}