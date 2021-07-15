// Domain: Category

import { Type } from '../type/type'

interface ICategory {
    id: number
    categoryName: string
    type: Type
}

export type CategoryProps = {
    id: number
    categoryName: string
    type: Type
}

export class Category implements ICategory {
    public id: number
    public categoryName: string
    public type: Type

    constructor(props: CategoryProps) {
        this.id = props.id
        this.categoryName = props.categoryName
        this.type = props.type
    }    
}