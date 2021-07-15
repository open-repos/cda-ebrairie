import { GetBorrowingById } from './getBorrowingById'
import { Request, Response } from 'express'

export class GetBorrowingByIdController {
    private useCase: GetBorrowingById

    constructor(getBorrowingById: GetBorrowingById) {
        this.useCase = getBorrowingById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Borrowing's id is required"
                }
            })

        } 

        const result = await this.useCase.getBorrowingById(id)

        console.log('Controller borrowing result', result)

        return res.status(200).json(result)
    }
}