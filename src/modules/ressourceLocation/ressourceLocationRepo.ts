import { ressourceLocationProps } from './ressourceLocationTypes'

export class RessourceLocationRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createRessourceLocation(ressourceLocationProps: ressourceLocationProps) {
        const RessourceLocationEntity = this.entities.RessourceLocation
        return await RessourceLocationEntity.create({ ressource: ressourceLocationProps.ressource, floor: ressourceLocationProps.floor, row: ressourceLocationProps.row }).save()
    }

    // public async getRessourceLocations() {
    //     const RessourceLocationEntity = this.entities.RessourceLocation
    //     return await RessourceLocationEntity.find()
    // }

    // public async getRessourceLocationById(id: any) {
    //     const RessourceLocationEntity = this.entities.RessourceLocation
    //     return await RessourceLocationEntity.findOne({where: {id: id}})
    // }

    public async getLocationByRessource(ressource: any) {
        const RessourceLocationEntity = this.entities.RessourceLocation
        return await RessourceLocationEntity.findOne({where: {ressource}})
    }

    // public async deleteRessourceLocation(id: any) {
    //     const RessourceLocationEntity = this.entities.RessourceLocation
    //     return await RessourceLocationEntity.delete({id: id})
    // }

    // public async updateRessourceLocation(id: any, newProps: ressourceLocationProps) {
    //     const RessourceLocationEntity = this.entities.RessourceLocation
    //     return await RessourceLocationEntity.update({id: id}, newProps)
    // }
}