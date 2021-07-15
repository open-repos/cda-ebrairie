import { RessourceLocationRepo } from "../../ressourceLocationRepo"
import { ressourceLocationProps } from '../../ressourceLocationTypes'
import { RessourceRepo } from "../../../ressource/ressourceRepo"
import { FloorRepo } from "../../../floor/floorRepo"
import { RowRepo } from "../../../row/rowRepo"

export class CreateRessourceLocation {
    private ressourceLocationRepo: RessourceLocationRepo
    private ressourceRepo: RessourceRepo
    private floorRepo: FloorRepo
    private rowRepo: RowRepo

    constructor(ressourceLocationRepo: RessourceLocationRepo, ressourceRepo: RessourceRepo, floorRepo: FloorRepo, rowRepo: RowRepo) {
        this.ressourceLocationRepo = ressourceLocationRepo
        this.ressourceRepo = ressourceRepo
        this.floorRepo = floorRepo
        this.rowRepo = rowRepo
    }

    public async createRessourceLocation(props: ressourceLocationProps) {
        
        const foundRessource = await this.ressourceRepo.getRessourceById(props.ressource)
        const foundFloor = await this.floorRepo.getFloorById(props.floor)
        const foundRow = await this.rowRepo.getRowById(props.row)

        props.ressource = foundRessource
        props.floor = foundFloor
        props.row = foundRow

        return await this.ressourceLocationRepo.createRessourceLocation(props)
    }
}