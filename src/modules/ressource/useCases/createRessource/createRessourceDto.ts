import { IsString, IsDefined, MinLength, IsInt } from 'class-validator'
import { AbstractDto } from '../../../../common/abstractDto'

export interface IRequestCreateRessourceDto {
    title: string
    quantity: number
    type: number
    category: number
    author: number
}

export class RequestCreateRessourceDto extends AbstractDto implements IRequestCreateRessourceDto {
    //-------------FIELD-------------
    @IsDefined({ message: "Ressource's title is required" })
    @IsString({message:"Ressource's title must be a string"})
    @MinLength(1, {
        message: "Ressource's title is too short",
    })
    public title: string

    @IsDefined({ message: "Quantity is required" })
    @IsInt({message:"Quantity must be a number"})
    public quantity: number

    @IsDefined({ message: "Type's id is required" })
    @IsInt({message:"Type's id must be a number"})
    public type: number

    @IsDefined({ message: "Category's id is required" })
    @IsInt({message:"Category's id must be a number"})
    public category: number

    @IsDefined({ message: "Author's id is required" })
    @IsInt({message:"Author's id must be a number"})
    public author: number

    constructor(props: IRequestCreateRessourceDto) {
        super();

        const { title, quantity, type, category, author } = props

        this.title = title
        this.quantity = quantity
        this.type = type
        this.category = category
        this.author = author
    }
}