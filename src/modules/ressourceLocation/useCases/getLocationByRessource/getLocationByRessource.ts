import { RessourceLocationRepo } from "../../ressourceLocationRepo";

export class GetLocationByRessource {
    private ressourceLocationRepo: RessourceLocationRepo

    constructor(ressourceLocationRepo: RessourceLocationRepo) {
        this.ressourceLocationRepo = ressourceLocationRepo
    }

    public async getLocationByRessource(ressource: any) {
       return await this.ressourceLocationRepo.getLocationByRessource(ressource)
    }

}