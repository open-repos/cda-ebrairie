// Domain: Author

interface IAuthor {
    id: number
    firstName: string
    lastName: string
    bio: string
}

export type AuthorProps = {
    id: number
    firstName: string
    lastName: string
    bio: string
}

export class Author implements IAuthor {
    public id: number
    public firstName: string
    public lastName: string
    public bio: string

    constructor(props: AuthorProps) {
        this.id = props.id
        this.firstName = props.firstName
        this.lastName = props.lastName
        this.bio = props.bio
    }    
}