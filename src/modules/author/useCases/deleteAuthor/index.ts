import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { AuthorRepo } from '../../authorRepo';
import { DeleteAuthor } from './deleteAuthor';
import { DeleteAuthorController } from './deleteAuthorController';


//Je construit mon repo avec les entités dont j'ai besoin
const authorRepo = new AuthorRepo(entitiesObject);
const deleteAuthor = new DeleteAuthor(authorRepo);
const deleteAuthorController = new DeleteAuthorController(deleteAuthor);

export{deleteAuthor, deleteAuthorController};