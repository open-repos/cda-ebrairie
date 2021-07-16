import { CreateFloor } from './createFloor'
import { Request, Response } from 'express'

//Controller
export class CreateFloorController {
    private useCase: CreateFloor

    constructor(createFloor: CreateFloor) {
        this.useCase = createFloor
    }

    public async execute(req: Request, res: Response) {

        //On récupère le body
        const { number } = req.body

        try {           
            const result = await this.useCase.createFloor({ number })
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