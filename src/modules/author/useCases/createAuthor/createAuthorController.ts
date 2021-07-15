
//Le controller

import { CreateAuthor} from './createAuthor';
import { Request, Response } from 'express';

export class CreateAuthorController {
    private useCase: CreateAuthor;

    constructor (createAuthor : CreateAuthor){
        this.useCase = createAuthor;
    }

    public async execute(req: Request, res: Response){
        const {firstName, lastName, bio} = req.body;

        if(!firstName){
            return res.status(400).json({
                error : {
                    message : 'firstName is required'
                }
            });
        }

        if(!lastName){
            return res.status(400).json({
                error:{
                    message : 'lastName is required'
                }
            })
        }

        if(!bio){
            return res.status(400).json({
                error : {
                    message : 'bio is required'
                }
            })
        }

        const authors = await this.useCase.execute({firstName, lastName, bio});
        console.log('Controller authors result', authors);
        return res.status(200).json(authors);
    }
}