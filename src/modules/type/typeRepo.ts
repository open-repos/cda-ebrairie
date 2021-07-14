import { typeProps } from './typeTypes'

export class TypeRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createType(typeProps: typeProps) {
        const TypeEntity = this.entities.Type
        return await TypeEntity.create({ typeName: typeProps.typeName }).save()
    }

    // public async getTypes() {
    //     const TypeEntity = this.entities.Type
    //     return await TypeEntity.find()
    // }

    // public async getTypeById(id: any) {
    //     const TypeEntity = this.entities.Type
    //     return await TypeEntity.findOne({where: {id: id}})
    // }

    // public async deleteType(id: any) {
    //     const TypeEntity = this.entities.Type
    //     return await TypeEntity.delete({id: id})
    // }

    // public async updateType(id: any, newProps: typeProps) {
    //     const TypeEntity = this.entities.Type
    //     return await TypeEntity.update({id: id}, newProps)
    // }
}