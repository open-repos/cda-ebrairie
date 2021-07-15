import { AuthorRepo } from "../../authorRepo";
import { authorProps } from '../../authorTypes'

export class CreateAuthor {
    private authorRepo: AuthorRepo

    constructor(authorRepo: AuthorRepo) {
        this.authorRepo = authorRepo
    }

    public async createAuthor(props: authorProps) {
        try {
            await this.authorRepo.createAuthor(props)
            return {
                success: true
            }

        } catch (err) {
            return {
                success: false,
                message: err
            }
        }
    }
}