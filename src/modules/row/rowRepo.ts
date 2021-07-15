import { rowProps } from './rowTypes'

export class RowRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createRow(rowProps: rowProps) {
        const RowEntity = this.entities.Row
        return await RowEntity.create({ number: rowProps.number }).save()
    }

    // public async getRows() {
    //     const RowEntity = this.entities.Row
    //     return await RowEntity.find()
    // }

    public async getRowById(id: any) {
        const RowEntity = this.entities.Row
        return await RowEntity.findOne({where: {id: id}})
    }

    // public async deleteRow(id: any) {
    //     const RowEntity = this.entities.Row
    //     return await RowEntity.delete({id: id})
    // }

    // public async updateRow(id: any, newProps: rowProps) {
    //     const RowEntity = this.entities.Row
    //     return await RowEntity.update({id: id}, newProps)
    // }
}