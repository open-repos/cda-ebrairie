import { CreateBorrowing } from './createBorrowing'
import { Request, Response } from 'express'

//DTO
import { RequestCreateBorrowingDto } from './createBorrowingDto'

//Controller
export class CreateBorrowingController {
    private useCase: CreateBorrowing

    constructor(createBorrowing: CreateBorrowing) {
        this.useCase = createBorrowing
    }

    public async execute(req: Request, res: Response) {

        const { member, ressource } = req.body

        const requestBorrowingDto = new RequestCreateBorrowingDto(req.body);
        const dtoErrors = await requestBorrowingDto.isValid(requestBorrowingDto)

        if (!!dtoErrors) {
            return res.status(400).json(dtoErrors)
        }

        try {           
            const result = await this.useCase.createBorrowing({ date: new Date(), ongoing: true, member, ressource })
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