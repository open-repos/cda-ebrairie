// Domain: Type

interface IType {
    id: number
    typeName: string
}

export type TypeProps = {
    id: number
    typeName: string
}

export class Type implements IType {
    public id: number
    public typeName: string

    constructor(props: TypeProps) {
        this.id = props.id
        this.typeName = props.typeName
    }    
}