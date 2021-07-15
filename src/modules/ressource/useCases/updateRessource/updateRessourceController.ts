import { UpdateRessource } from './updateRessource'
import { Request, Response } from 'express'

export class UpdateRessourceController{
    private useCase: UpdateRessource

    constructor(updateRessource: UpdateRessource) {
        this.useCase = updateRessource
    }

    public async execute(req: Request, res: Response) {
        const { title, quantity, type, category, author } = req.body
        const id = req.params.id

        if (!title) {
            return res.status(400).json({
                error: {
                    message: 'Title is required'
                }
            });
        }

        if (!quantity) {
            return res.status(400).json({
                error: {
                    message: 'Quantity is required'
                }
            });
        }
        
        if (!type) {
            return res.status(400).json({
                error: {
                    message: 'Type is required'
                }
            });
        }

        if (!category) {
            return res.status(400).json({
                error: {
                    message: "Category is required"
                }
            })

        }
        
        if (!author) {
            return res.status(400).json({
                error: {
                    message: "Author is required"
                }
            })

        }  

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Ressource's id is required"
                }
            })

        }          

        const newProps = {
           title,
           quantity,
           type,
           category,
           author
        }

        const results = await this.useCase.updateRessource(id, newProps);
        
        console.log('Controller ressource result', results);

        res.status(200).json(results);
        
    }
}