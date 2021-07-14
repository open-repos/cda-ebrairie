import { TypeRepo } from "../../typeRepo";
import { typeProps } from '../../typeTypes'

export class CreateType {
    private typeRepo: TypeRepo

    constructor(typeRepo: TypeRepo) {
        this.typeRepo = typeRepo
    }

    public async createType(props: typeProps) {
        try {
            await this.typeRepo.createType(props)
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