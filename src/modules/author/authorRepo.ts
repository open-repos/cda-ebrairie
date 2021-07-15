import { authorProps } from './authorTypes'

export class AuthorRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createAuthor(authorProps: authorProps) {
        const AuthorEntity = this.entities.Author
        return await AuthorEntity.create({ firstName: authorProps.firstName, lastName: authorProps.lastName, bio: authorProps.bio }).save()
    }

    // public async getAuthors() {
    //     const AuthorEntity = this.entities.Author
    //     return await AuthorEntity.find()
    // }

    public async getAuthorById(id: any) {
        const AuthorEntity = this.entities.Author
        return await AuthorEntity.findOne({where: {id: id}})
    }

    // public async deleteAuthor(id: any) {
    //     const AuthorEntity = this.entities.Author
    //     return await AuthorEntity.delete({id: id})
    // }

    // public async updateAuthor(id: any, newProps: authorProps) {
    //     const AuthorEntity = this.entities.Author
    //     return await AuthorEntity.update({id: id}, newProps)
    // }
}