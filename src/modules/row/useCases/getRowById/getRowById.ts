import { RowRepo } from "../../rowRepo";

export class GetRowById {
    private rowRepo: RowRepo

    constructor(rowRepo: RowRepo) {
        this.rowRepo = rowRepo
    }

    public async getRowById(id: any) {
       return await this.rowRepo.getRowById(id)
    }

}