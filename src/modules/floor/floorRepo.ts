import { floorProps } from './floorTypes'

export class FloorRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createFloor(floorProps: floorProps) {
        const FloorEntity = this.entities.Floor
        return await FloorEntity.create({ number: floorProps.number }).save()
    }

    // public async getFloors() {
    //     const FloorEntity = this.entities.Floor
    //     return await FloorEntity.find()
    // }

    public async getFloorById(id: any) {
        const FloorEntity = this.entities.Floor
        return await FloorEntity.findOne({where: {id: id}})
    }

    // public async deleteFloor(id: any) {
    //     const FloorEntity = this.entities.Floor
    //     return await FloorEntity.delete({id: id})
    // }

    // public async updateFloor(id: any, newProps: floorProps) {
    //     const FloorEntity = this.entities.Floor
    //     return await FloorEntity.update({id: id}, newProps)
    // }
}