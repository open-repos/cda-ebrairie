import { CreateWishlist } from './createWishlist'
import { Request, Response } from 'express'

//DTO
import { RequestCreateWishlistDto } from './createWishlistDto'

//Controller
export class CreateWishlistController {
    private useCase: CreateWishlist

    constructor(createWishlist: CreateWishlist) {
        this.useCase = createWishlist
    }

    public async execute(req: Request, res: Response) {

        const { member, ressource } = req.body

        const requestWishlistDto = new RequestCreateWishlistDto(req.body);
        const dtoErrors = await requestWishlistDto.isValid(requestWishlistDto)

        if (!!dtoErrors) {
            return res.status(400).json(dtoErrors)
        }

        try {           
            const result = await this.useCase.createWishlist({ date: new Date(), member, ressource })
            if (!result.success) {
                return res.status(400).json(result)
            }
            return res.status(201).json(); // 201 = code creation

        } catch (err) {
            console.log(err)
            return res.status(500).json({message: "Something went wrong"})
        }
    }
}