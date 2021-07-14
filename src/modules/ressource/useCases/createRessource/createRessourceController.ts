import { CreateRessource } from './createRessource'
import { Request, Response } from 'express'

//DTO
import { RequestCreateRessourceDto } from './createRessourceDto'

//Controller
export class CreateRessourceController {
    private useCase: CreateRessource

    constructor(createRessource: CreateRessource) {
        this.useCase = createRessource
    }

    public async execute(req: Request, res: Response) {

        const { title, quantity, type, category, author } = req.body

        const requestRessourceDto = new RequestCreateRessourceDto(req.body);
        const dtoErrors = await requestRessourceDto.isValid(requestRessourceDto)

        if (!!dtoErrors) {
            return res.status(400).json(dtoErrors)
        }

        try {           
            const result = await this.useCase.createRessource({ title, quantity, type, category, author })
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