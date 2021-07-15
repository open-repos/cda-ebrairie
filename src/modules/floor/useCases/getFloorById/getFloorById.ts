import { FloorRepo } from "../../floorRepo";

export class GetFloorById {
    private floorRepo: FloorRepo

    constructor(floorRepo: FloorRepo) {
        this.floorRepo = floorRepo
    }

    public async getFloorById(id: any) {
       return await this.floorRepo.getFloorById(id)
    }

}