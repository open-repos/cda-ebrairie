import { AuthorRepo } from "../../authorRepo";

export class GetAuthorById {
    private authorRepo: AuthorRepo

    constructor(authorRepo: AuthorRepo) {
        this.authorRepo = authorRepo
    }

    public async getAuthorById(id: any) {
       return await this.authorRepo.getAuthorById(id)
    }

}