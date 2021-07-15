import { BorrowingRepo } from "../../borrowingRepo";

export class GetBorrowingById {
    private borrowingRepo: BorrowingRepo

    constructor(borrowingRepo: BorrowingRepo) {
        this.borrowingRepo = borrowingRepo
    }

    public async getBorrowingById(id: any) {
       return await this.borrowingRepo.getBorrowingById(id)
    }

}