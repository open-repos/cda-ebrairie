import { GetWishlistById } from './getWishlistById'
import { Request, Response } from 'express'

export class GetWishlistByIdController {
    private useCase: GetWishlistById

    constructor(getWishlistById: GetWishlistById) {
        this.useCase = getWishlistById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Wishlist's id is required"
                }
            })

        } 

        const result = await this.useCase.getWishlistById(id)

        console.log('Controller wishlist result', result)

        return res.status(200).json(result)
    }
}