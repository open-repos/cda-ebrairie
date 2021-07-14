import { RessourceRepo } from "../../ressourceRepo";

export class GetRessources {
    private ressourceRepo: RessourceRepo

    constructor(ressourceRepo: RessourceRepo) {
        this.ressourceRepo = ressourceRepo
    }

    public async getRessources() {
        return await this.ressourceRepo.getRessources();
    }
}