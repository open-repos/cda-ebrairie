import { authorProps} from './authorTypes'
// import { Author } from '../../app/database/typeorm/entities/author';

export class AuthorRepo {
    private entities:any ;

    constructor(entities:any){
        this.entities = entities;
    }

    public async create(props: authorProps){
        const authorEntity = this.entities.Author;

        await authorEntity.create(props).save();

        return;

    }

    public async exists(firstName: string, lastName: string): Promise<boolean> {
        const authorEntity = this.entities.Author;

        const result = await authorEntity.findOne({ firstName: firstName,lastName: lastName })

        return !!result === true;
    }

    public async getAuthors(){
        const authorEntity = this.entities.Author;
        return await authorEntity.find()
    }

    public async getAuthorById(id: any){
        const authorEntity = this.entities.Author;
        return await authorEntity.findOne({id : id})
    }

    public async deleteAuthor(id: any){
        const authorEntity = this.entities.Author;
        return await authorEntity.delete({id: id})
    }

    public async updateAuthor(id :any, newProps : authorProps){
        const authorEntity = this.entities.Author;
        return await authorEntity.update({id: id},newProps )  
    }
}