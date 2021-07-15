import { CategoryRepo } from "../../categoryRepo";

export class GetCategoryById {
    private categoryRepo: CategoryRepo

    constructor(categoryRepo: CategoryRepo) {
        this.categoryRepo = categoryRepo
    }

    public async getCategoryById(id: any) {
       return await this.categoryRepo.getCategoryById(id)
    }

}