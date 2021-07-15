import { RessourceRepo } from "../../ressourceRepo";

export class GetRessourceById {
    private ressourceRepo: RessourceRepo

    constructor(ressourceRepo: RessourceRepo) {
        this.ressourceRepo = ressourceRepo
    }

    public async getRessourceById(id: any) {
       return await this.ressourceRepo.getRessourceById(id)
    }

}