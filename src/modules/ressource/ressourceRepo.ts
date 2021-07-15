import { ressourceProps } from './ressourceTypes'

export class RessourceRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createRessource(ressourceProps: ressourceProps) {
        const RessourceEntity = this.entities.Ressource
        return await RessourceEntity.create({ title: ressourceProps.title, quantity: ressourceProps.quantity, type: ressourceProps.type, category: ressourceProps.category, author: ressourceProps.author }).save()
    }

    public async getRessources() {
        const RessourceEntity = this.entities.Ressource
        return await RessourceEntity.find()
    }

    public async getRessourceById(id: any) {
        const RessourceEntity = this.entities.Ressource
        return await RessourceEntity.findOne({where: {id: id}})
    }

    public async getRessourcesByCategory(category: any) {
        const RessourceEntity = this.entities.Ressource
        return await RessourceEntity.findOne({where: {category: category}})
    }

    public async getRessourcesByType(type: any) {
        const RessourceEntity = this.entities.Ressource
        return await RessourceEntity.findOne({where: {type: type}})
    }


    // public async deleteRessource(id: any) {
    //     const RessourceEntity = this.entities.Ressource
    //     return await RessourceEntity.delete({id: id})
    // }

    // public async updateRessource(id: any, newProps: typeProps) {
    //     const RessourceEntity = this.entities.Ressource
    //     return await RessourceEntity.update({id: id}, newProps)
    // }
}