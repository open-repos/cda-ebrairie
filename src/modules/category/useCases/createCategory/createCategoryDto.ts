  
import { IsString, IsDefined, MinLength, IsInt } from 'class-validator'
import { AbstractDto } from '../../../../common/abstractDto'

export interface IRequestCreateCategoryDto {
    categoryName: string;
    type: number
}

export class RequestCreateCategoryDto extends AbstractDto implements IRequestCreateCategoryDto {
    //-------------FIELD-------------
    @IsDefined({ message: "Category's name is required" })
    @IsString({message:"Category's name must be a string"})
    @MinLength(3, {
        message: "Category's name is too short",
    })
    public categoryName: string

    @IsDefined({ message: "Type's id is required" })
    @IsInt({message:"Type's id must be a number"})
    public type: number

    constructor(props: IRequestCreateCategoryDto) {
        super();

        const { categoryName, type } = props

        this.categoryName = categoryName
        this.type = type
    }
}