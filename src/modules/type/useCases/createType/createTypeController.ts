import { CreateType } from './createType'
import { Request, Response } from 'express'

//DTO
import { RequestCreateTypeDto } from './createTypeDto'

//Controller
export class CreateTypeController {
    private useCase: CreateType

    constructor(createType: CreateType) {
        this.useCase = createType
    }

    public async execute(req: Request, res: Response) {

        //On récupère le body
        const { typeName } = req.body

        const requestTypeDto = new RequestCreateTypeDto(req.body);
        const dtoErrors = await requestTypeDto.isValid(requestTypeDto)

        if (!!dtoErrors) {
            return res.status(400).json(dtoErrors)
        }

        try {           
            const result = await this.useCase.createType({ typeName })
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