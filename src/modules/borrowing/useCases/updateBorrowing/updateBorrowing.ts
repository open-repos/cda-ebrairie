import { BorrowingRepo } from "../../borrowingRepo";
import { borrowingProps } from '../../borrowingTypes'

export class UpdateBorrowing{
    private borrowingRepo: BorrowingRepo

    constructor(borrowingRepo: BorrowingRepo) {
        this.borrowingRepo = borrowingRepo
    }

    public async updateBorrowing(id: number|string, newProps: borrowingProps) {
        return await this.borrowingRepo.updateBorrowing(id, newProps)
    }
}