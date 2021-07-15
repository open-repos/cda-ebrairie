import { CreateCategory } from './createCategory'
import { Request, Response } from 'express'

//DTO
import { RequestCreateCategoryDto } from './createCategoryDto'

//Controller
export class CreateCategoryController {
    private useCase: CreateCategory

    constructor(createCategory: CreateCategory) {
        this.useCase = createCategory
    }

    public async execute(req: Request, res: Response) {

        const { categoryName, type } = req.body

        const requestCategoryDto = new RequestCreateCategoryDto(req.body);
        const dtoErrors = await requestCategoryDto.isValid(requestCategoryDto)

        if (!!dtoErrors) {
            return res.status(400).json(dtoErrors)
        }

        try {           
            const result = await this.useCase.createCategory({ categoryName, type })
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