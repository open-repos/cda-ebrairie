import { RessourceRepo } from "../../ressourceRepo";

export class DeleteRessource{
    private ressourceRepo: RessourceRepo

    constructor(ressourceRepo: RessourceRepo) {
        this.ressourceRepo = ressourceRepo
    }

    public async deleteRessource(id: any) {
        return await this.ressourceRepo.deleteRessource(id)
    }
}