import { GetBorrowingsOngoing } from './getBorrowingsOngoing'
import { Request, Response } from 'express'

export class GetBorrowingsOngoingController {
    private useCase: GetBorrowingsOngoing

    constructor(getBorrowingsOngoing: GetBorrowingsOngoing) {
        this.useCase = getBorrowingsOngoing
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

        const result = await this.useCase.getBorrowingsOngoing(member)

        console.log('Controller borrowing result', result)

        return res.status(200).json(result)
    }
}