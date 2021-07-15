import { RessourceRepo } from "../../ressourceRepo";

export class GetRessourcesByType {
    private ressourceRepo: RessourceRepo

    constructor(ressourceRepo: RessourceRepo) {
        this.ressourceRepo = ressourceRepo
    }

    public async getRessourcesByType(type: any) {
       return await this.ressourceRepo.getRessourcesByType(type)
    }

}