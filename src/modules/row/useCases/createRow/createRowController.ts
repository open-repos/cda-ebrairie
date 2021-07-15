import { CreateRow } from './createRow'
import { Request, Response } from 'express'

//Controller
export class CreateRowController {
    private useCase: CreateRow

    constructor(createRow: CreateRow) {
        this.useCase = createRow
    }

    public async execute(req: Request, res: Response) {

        //On récupère le body
        const { number } = req.body

        try {           
            const result = await this.useCase.createRow({ number })
            if (!result.success) {
                return res.status(400).json(result)
            }
            return res.status(201).json(); // 201 = code creation

        } catch (err) {
            console.log(err);
            return res.status(500).json({message: "Something went wrong"})            
        }
    }
}