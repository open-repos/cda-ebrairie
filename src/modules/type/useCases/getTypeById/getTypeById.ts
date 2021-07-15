import { TypeRepo } from "../../typeRepo";

export class GetTypeById {
    private typeRepo: TypeRepo

    constructor(typeRepo: TypeRepo) {
        this.typeRepo = typeRepo
    }

    public async getTypeById(id: any) {
       return await this.typeRepo.getTypeById(id)
    }

}