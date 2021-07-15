//UseCase -> Service -> de la logique

import { AuthorRepo } from '../../authorRepo';
import { authorProps } from '../../authorTypes';

export class CreateAuthor {
    private authorRepo : AuthorRepo;

    constructor(authorRepo : AuthorRepo){
        this.authorRepo = authorRepo;
    }

    public async execute(props: authorProps){
    
        try {
            const authorAlreadyExists = await this.authorRepo.exists(props.firstName, props.lastName);

            if (authorAlreadyExists ) {
                return {
                    success: false,
                    message: 'Author already exists'
                }
            }

            await this.authorRepo.create(props);

            return {
                success: true,
                message: 'Author is correctly created'
            }
        }
        catch (err) {
            return {
                success: false,
                message: err
            }
        }
    }
}