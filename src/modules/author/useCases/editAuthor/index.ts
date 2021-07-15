import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { AuthorRepo } from '../../authorRepo';
import { EditAuthor } from './editAuthor';
import { EditAuthorController } from './editAuthorController';


//Je construit mon repo avec les entités dont j'ai besoin
const authorRepo = new AuthorRepo(entitiesObject);
const editAuthor = new EditAuthor(authorRepo);
const editAuthorController = new EditAuthorController(editAuthor);

export{editAuthor, editAuthorController};