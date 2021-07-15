import { CreateRessourceLocation } from './createRessourceLocation'
import { Request, Response } from 'express'

//Controller
export class CreateRessourceLocationController {
    private useCase: CreateRessourceLocation

    constructor(createRessourceLocation: CreateRessourceLocation) {
        this.useCase = createRessourceLocation
    }

    public async execute(req: Request, res: Response) {

        const { ressource, floor, row } = req.body

        try {           
            const result = await this.useCase.createRessourceLocation({ ressource, floor, row })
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