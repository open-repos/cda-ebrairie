//UseCase -> Service -> de la logique

import { AuthorRepo } from '../../authorRepo';


export class ReadAllAuthors {
    private authorRepo : AuthorRepo;

    constructor(authorRepo : AuthorRepo){
        this.authorRepo = authorRepo;
    }

    public async execute(){
    
        try {
            
            return await this.authorRepo.getAuthors();

        }
        catch (err) {
            return {
                success: false,
                message: err
            }
        }
    }
}