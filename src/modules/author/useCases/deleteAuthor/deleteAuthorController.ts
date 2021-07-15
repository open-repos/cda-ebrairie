//Le controller

import { DeleteAuthor } from './deleteAuthor';
import { Request, Response } from 'express';

export class DeleteAuthorController {
    private useCase: DeleteAuthor;

    constructor (deleteAuthor : DeleteAuthor){
        this.useCase = deleteAuthor;
    }

    public async execute( req: Request,res: Response){
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Author's id is required"
                }
            })
        }

        const result = await this.useCase.delete(id);
        console.log('Controller result result', result);
        return res.status(200).json(result);
    }
}