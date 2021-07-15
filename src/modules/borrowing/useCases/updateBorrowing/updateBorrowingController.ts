import { UpdateBorrowing } from './updateBorrowing'
import { Request, Response } from 'express'
import { BorrowingRepo } from "../../borrowingRepo"


export class UpdateBorrowingController{
    private useCase: UpdateBorrowing
    private borrowingRepo: BorrowingRepo

    constructor(updateBorrowing: UpdateBorrowing, borrowingRepo: BorrowingRepo) {
        this.useCase = updateBorrowing
        this.borrowingRepo = borrowingRepo
    }

    public async execute(req: Request, res: Response) {
        const { ongoing } = req.body
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Borrowing's id is required"
                }
            })

        }          

        const foundBorrowing = await this.borrowingRepo.getBorrowingById(id)
       
        const results = await this.useCase.updateBorrowing(id, {date: foundBorrowing.date, ongoing: ongoing, member: foundBorrowing.member, ressource: foundBorrowing.ressource});
        
        console.log('Controller borrowing result', results);

        res.status(200).json(results);
        
    }
}