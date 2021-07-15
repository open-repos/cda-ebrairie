import { GetWishlistByRessource } from './getWishlistByRessource'
import { Request, Response } from 'express'

export class GetWishlistByRessourceController {
    private useCase: GetWishlistByRessource

    constructor(getWishlistByRessource: GetWishlistByRessource) {
        this.useCase = getWishlistByRessource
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

        const result = await this.useCase.getWishlistByRessource(ressource)

        console.log('Controller wishlist result', result)

        return res.status(200).json(result)
    }
}