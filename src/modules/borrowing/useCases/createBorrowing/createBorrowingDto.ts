import { IsString, IsDefined, MinLength, IsInt } from 'class-validator'
import { AbstractDto } from '../../../../common/abstractDto'

export interface IRequestCreateBorrowingDto {
    member: string;
    ressource: number
}

export class RequestCreateBorrowingDto extends AbstractDto implements IRequestCreateBorrowingDto {
    //-------------FIELD-------------
    @IsDefined({ message: "Member's id is required" })
    @IsString({message:"Member's id must be a string"})
    public member: string

    @IsDefined({ message: "Ressource's id is required" })
    @IsInt({message:"Ressource's id must be a number"})
    public ressource: number

    constructor(props: IRequestCreateBorrowingDto) {
        super();

        const { member, ressource } = props

        this.member = member
        this.ressource = ressource
    }
}