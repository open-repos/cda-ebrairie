import { GetRessourcesByCategory } from './getRessourcesByCategory'
import { Request, Response } from 'express'

export class GetRessourcesByCategoryController {
    private useCase: GetRessourcesByCategory

    constructor(getRessourcesByCategory: GetRessourcesByCategory) {
        this.useCase = getRessourcesByCategory
    }

    public async execute(req: Request, res: Response) {
        const category = req.params.category
        console.log(category);
        

        if (!category) {
            return res.status(400).json({
                error: {
                    message: "Category's id is required"
                }
            })

        } 

        const result = await this.useCase.getRessourcesByCategory(category)

        console.log('Controller ressource result', result)

        return res.status(200).json(result)
    }
}