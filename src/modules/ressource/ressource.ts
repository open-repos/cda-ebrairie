// Domain: Ressource

import { Type } from '../type/type'
import { Category } from '../category/category'
import { Author } from '../author/author'

interface IRessource {
    id: number
    title: string
    quantity: number
    type: Type
    category: Category
    author: Author
}

export type RessourceProps = {
    id: number
    title: string
    quantity: number
    type: Type
    category: Category
    author: Author
}

export class Ressource implements IRessource {
    public id: number
    public title: string
    public quantity: number
    public type: Type
    public category: Category
    public author: Author

    constructor(props: RessourceProps) {
        this.id = props.id
        this.title = props.title
        this.quantity = props.quantity
        this.type = props.type
        this.category = props.category
        this.author = props.author
    }    
}