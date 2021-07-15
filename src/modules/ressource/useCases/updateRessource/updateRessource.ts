import { RessourceRepo } from "../../ressourceRepo";
import { ressourceProps } from '../../ressourceTypes'

export class UpdateRessource{
    private ressourceRepo: RessourceRepo

    constructor(ressourceRepo: RessourceRepo) {
        this.ressourceRepo = ressourceRepo
    }

    public async updateRessource(id: any, newProps: ressourceProps) {
        return await this.ressourceRepo.updateRessource(id, newProps)
    }
}