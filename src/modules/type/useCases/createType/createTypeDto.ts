  
import { IsString, IsDefined, MinLength } from 'class-validator'
import { AbstractDto } from '../../../../common/abstractDto'

export interface IRequestCreateTypeDto {
    typeName: string;
}

export class RequestCreateTypeDto extends AbstractDto implements IRequestCreateTypeDto {
    //-------------FIELD-------------
    @IsDefined({ message: "Type's name is required" })
    @IsString({message:"Type's name must be a string"})
    @MinLength(3, {
        message: "Type's name is too short",
    })
    public typeName: string

    constructor(props: IRequestCreateTypeDto) {
        super();

        const { typeName } = props

        this.typeName = typeName
    }
}