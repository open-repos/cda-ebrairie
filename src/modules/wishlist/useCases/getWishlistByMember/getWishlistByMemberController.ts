import { GetWishlistsByMember } from './getWishlistByMember'
import { Request, Response } from 'express'

export class GetWishlistsByMemberController {
    private useCase: GetWishlistsByMember

    constructor(getWishlistsByMember: GetWishlistsByMember) {
        this.useCase = getWishlistsByMember
    }

    public async execute(req: Request, res: Response) {
        const member = req.params.member

        if (!member) {
            return res.status(400).json({
                error: {
                    message: "Member's id is required"
                }
            })

        } 

        const result = await this.useCase.getWishlistsByMember(member)

        console.log('Controller wishlist result', result)

        return res.status(200).json(result)
    }
}