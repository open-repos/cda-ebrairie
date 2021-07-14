import { CreateAuthor } from './createAuthor'
import { Request, Response } from 'express'

//DTO
import { RequestCreateAuthorDto } from './createAuthorDto'

//Controller
export class CreateAuthorController {
    private useCase: CreateAuthor

    constructor(createAuthor: CreateAuthor) {
        this.useCase = createAuthor
    }

    public async execute(req: Request, res: Response) {

        const { firstName, lastName, bio } = req.body

        const requestAuthorDto = new RequestCreateAuthorDto(req.body);
        const dtoErrors = await requestAuthorDto.isValid(requestAuthorDto)

        if (!!dtoErrors) {
            return res.status(400).json(dtoErrors)
        }

        try {           
            const result = await this.useCase.createAuthor({ firstName, lastName, bio })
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