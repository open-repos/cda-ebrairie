import { FloorRepo } from "../../floorRepo";
import { floorProps } from '../../floorTypes'

export class CreateFloor {
    private floorRepo: FloorRepo

    constructor(floorRepo: FloorRepo) {
        this.floorRepo = floorRepo
    }

    public async createFloor(props: floorProps) {
        try {
            await this.floorRepo.createFloor(props)
            return {
                success: true
            }

        } catch (err) {
            throw err
            return {
                success: false,
                message: err
            }
        }
    }
}