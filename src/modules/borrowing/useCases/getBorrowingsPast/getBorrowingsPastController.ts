import { GetBorrowingsPast } from './getBorrowingsPast'
import { Request, Response } from 'express'

export class GetBorrowingsPastController {
    private useCase: GetBorrowingsPast

    constructor(getBorrowingsPast: GetBorrowingsPast) {
        this.useCase = getBorrowingsPast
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

        const result = await this.useCase.getBorrowingsPast(member)

        console.log('Controller borrowing result', result)

        return res.status(200).json(result)
    }
}