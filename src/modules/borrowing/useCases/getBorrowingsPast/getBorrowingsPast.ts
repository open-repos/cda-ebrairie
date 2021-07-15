import { BorrowingRepo } from "../../borrowingRepo";

export class GetBorrowingsPast {
    private borrowingRepo: BorrowingRepo

    constructor(borrowingRepo: BorrowingRepo) {
        this.borrowingRepo = borrowingRepo
    }

    public async getBorrowingsPast(member: number|string) {
       return await this.borrowingRepo.getBorrowingsPast(member)
    }

}