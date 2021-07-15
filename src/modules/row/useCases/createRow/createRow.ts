import { RowRepo } from "../../rowRepo";
import { rowProps } from '../../rowTypes'

export class CreateRow {
    private rowRepo: RowRepo

    constructor(rowRepo: RowRepo) {
        this.rowRepo = rowRepo
    }

    public async createRow(props: rowProps) {
        try {
            await this.rowRepo.createRow(props)
            return {
                success: true
            }

        } catch (err) {
            return {
                success: false,
                message: err
            }
        }
    }
}