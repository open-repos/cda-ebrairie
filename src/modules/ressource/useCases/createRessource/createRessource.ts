import { RessourceRepo } from "../../ressourceRepo";
import { ressourceProps } from '../../ressourceTypes'
import { TypeRepo } from "../../../type/typeRepo";
import { CategoryRepo } from "../../../category/categoryRepo"
import { AuthorRepo } from "../../../author/authorRepo"

export class CreateRessource {
    private ressourceRepo: RessourceRepo
    private typeRepo: TypeRepo
    private categoryRepo: CategoryRepo
    private authorRepo: AuthorRepo

    constructor(ressourceRepo: RessourceRepo, typeRepo: TypeRepo, categoryRepo: CategoryRepo, authorRepo: AuthorRepo) {
        this.ressourceRepo = ressourceRepo
        this.typeRepo = typeRepo
        this.categoryRepo = categoryRepo
        this.authorRepo = authorRepo
    }

    public async createRessource(props: ressourceProps) {
        
        const foundType = await this.typeRepo.getTypeById(props.type)
        const foundCategory = await this.categoryRepo.getCategoryById(props.category)
        const foundAuthor = await this.authorRepo.getAuthorById(props.author)

        props.type = foundType
        props.category = foundCategory
        props.author = foundAuthor

        return await this.ressourceRepo.createRessource(props)
    }
}