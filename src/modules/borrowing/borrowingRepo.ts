import { borrowingProps } from './borrowingTypes'

export class BorrowingRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createBorrowing(borrowingProps: borrowingProps) {
        const BorrowingEntity = this.entities.Borrowing
        return await BorrowingEntity.create({ date: borrowingProps.date, ongoing: borrowingProps.ongoing, member: borrowingProps.member, ressource: borrowingProps.ressource}).save()
    }

    // public async getBorrowings() {
    //     const BorrowingEntity = this.entities.Borrowing
    //     return await BorrowingEntity.find()
    // }

    public async getBorrowingById(id: any) {
        const BorrowingEntity = this.entities.Borrowing
        return await BorrowingEntity.findOne({where: {id: id}})
    }
    
    public async getBorrowingsOngoing(member: number|string ) {
        const BorrowingEntity = this.entities.Borrowing
        return await BorrowingEntity.find({where: {member: member, ongoing: true}})
    }

    public async getBorrowingsPast(member: number|string ) {
        const BorrowingEntity = this.entities.Borrowing
        return await BorrowingEntity.find({where: {member: member, ongoing: false}})
    }

    // public async deleteBorrowing(id: any) {
    //     const BorrowingEntity = this.entities.Borrowing
    //     return await BorrowingEntity.delete({id: id})
    // }

    public async updateBorrowing(id: any, newProps: borrowingProps) {
        const BorrowingEntity = this.entities.Borrowing
        return await BorrowingEntity.update({id: id}, newProps)
    }
}