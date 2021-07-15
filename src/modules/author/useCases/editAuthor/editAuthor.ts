//UseCase -> Service -> de la logique

import { AuthorRepo } from '../../authorRepo';
import { authorProps } from '../../authorTypes';

export class EditAuthor {
    private authorRepo : AuthorRepo;

    constructor(authorRepo : AuthorRepo){
        this.authorRepo = authorRepo;
    }

    public async update(id: any, newProps : authorProps){
    
        try {
            
            const authorExist = await this.authorRepo.getAuthorById(id);
            if(!authorExist){
                return{
                    success: false,
                    message: 'Author does not exist' 
                }
            }
            await this.authorRepo.updateAuthor(id, newProps  );

            return {
                success: true,
                message: 'Author is edited'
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
