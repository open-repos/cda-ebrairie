import { DeleteWishlist } from './deleteWishlist'
import { Request, Response } from 'express'

export class DeleteWishlistController{
    private useCase: DeleteWishlist

    constructor(deleteWishlist: DeleteWishlist) {
        this.useCase = deleteWishlist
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

        const results = await this.useCase.deleteWishlist(id)
        console.log('Controller wishlist result', results);

        res.status(200).json(results)
    }
}