//UseCase -> Service -> de la logique

import { AuthorRepo } from '../../authorRepo';


export class DeleteAuthor {
    private authorRepo : AuthorRepo;

    constructor(authorRepo : AuthorRepo){
        this.authorRepo = authorRepo;
    }

    public async delete(id: any){
    
        try {
            const authorExist = await this.authorRepo.getAuthorById(id);
            if(!authorExist){
                return{
                    success: false,
                    message: 'Author does not exist' 
                }
            }

            await this.authorRepo.deleteAuthor(id);

            return {
                success: true,
                message: 'Author is deleted'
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