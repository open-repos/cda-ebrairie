//Le controller

import { ReadAllAuthors } from './readAllAuthors';
import { Request, Response } from 'express';

export class ReadAllAuthorsController {
    private useCase: ReadAllAuthors;

    constructor (readAllAuthors : ReadAllAuthors){
        this.useCase = readAllAuthors;
    }

    public async execute( _: Request,res: Response){

        const authors = await this.useCase.execute();
        console.log('Controller authors result', authors);
        return res.status(200).json(authors);
    }
}