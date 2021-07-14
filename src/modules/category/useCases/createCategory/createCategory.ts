import { CategoryRepo } from "../../categoryRepo";
import { categoryProps } from '../../categoryTypes'
import { TypeRepo } from "../../../type/typeRepo";

export class CreateCategory {
    private categoryRepo: CategoryRepo
    private typeRepo: TypeRepo

    constructor(categoryRepo: CategoryRepo, typeRepo: TypeRepo) {
        this.categoryRepo = categoryRepo
        this.typeRepo = typeRepo
    }

    public async createCategory(props: categoryProps) {
        
        const foundType = await this.typeRepo.getTypeById(props.type)

        props.type = foundType

        return await this.categoryRepo.createCategory(props)
    }
}