  
import { IsString, IsDefined, MinLength } from 'class-validator'
import { AbstractDto } from '../../../../common/abstractDto'

export interface IRequestCreateAuthorDto {
    firstName: string
    lastName: string
    bio: string
}

export class RequestCreateAuthorDto extends AbstractDto implements IRequestCreateAuthorDto {
    //-------------FIELD-------------
    @IsDefined({ message: "Author's first name is required" })
    @IsString({message:"Author's first name must be a string"})
    @MinLength(1, {
        message: "Author's first name is too short",
    })
    public firstName: string

    @IsDefined({ message: "Author's last name is required" })
    @IsString({message:"Author's last name must be a string"})
    @MinLength(1, {
        message: "Author's last name is too short",
    })
    public lastName: string

    @IsDefined({ message: "Author's bio is required" })
    @IsString({message:"Author's bio must be a string"})
    @MinLength(1, {
        message: "Author's bio is too short",
    })
    public bio: string

    constructor(props: IRequestCreateAuthorDto) {
        super();

        const { firstName, lastName, bio } = props

        this.firstName = firstName
        this.lastName = lastName
        this.bio = bio
    }
}