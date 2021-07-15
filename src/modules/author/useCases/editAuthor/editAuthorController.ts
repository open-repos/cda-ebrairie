//Le controller

import { EditAuthor } from './editAuthor';
import { Request, Response } from 'express';

export class EditAuthorController {
    private useCase: EditAuthor;

    constructor (editAuthor : EditAuthor){
        this.useCase = editAuthor;
    }

    public async execute( req: Request,res: Response){
        const id = req.params.id;
        const {firstName, lastName, bio} = req.body;

        if (!id) {
            return res.status(400).json({
                error: {
                    message: "Author's id is required"
                }
            })
        }

        const result = await this.useCase.update(id, {firstName, lastName, bio});
        console.log('Controller result result', result);
        return res.status(200).json(result);
    }
}