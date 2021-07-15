import { BorrowingRepo } from "../../borrowingRepo";

export class GetBorrowingsOngoing {
    private borrowingRepo: BorrowingRepo

    constructor(borrowingRepo: BorrowingRepo) {
        this.borrowingRepo = borrowingRepo
    }

    public async getBorrowingsOngoing(member: number|string) {
       return await this.borrowingRepo.getBorrowingsOngoing(member)
    }

}