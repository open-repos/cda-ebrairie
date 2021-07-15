import { GetFloorById } from './getFloorById'
import { Request, Response } from 'express'

export class GetFloorByIdController {
    private useCase: GetFloorById

    constructor(getFloorById: GetFloorById) {
        this.useCase = getFloorById
    }

    public async execute(req: Request, res: Response) {
        const id = req.params.id

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Floor's id is required"
                }
            })

        } 

        const result = await this.useCase.getFloorById(id)

        console.log('Controller floor result', result)

        return res.status(200).json(result)
    }
}