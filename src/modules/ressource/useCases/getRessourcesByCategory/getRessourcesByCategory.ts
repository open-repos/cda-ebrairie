import { RessourceRepo } from "../../ressourceRepo";

export class GetRessourcesByCategory {
    private ressourceRepo: RessourceRepo

    constructor(ressourceRepo: RessourceRepo) {
        this.ressourceRepo = ressourceRepo
    }

    public async getRessourcesByCategory(category: any) {
       return await this.ressourceRepo.getRessourcesByCategory(category)
    }

}