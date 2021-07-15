
import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { AuthorRepo } from '../../authorRepo';
import { CreateAuthor } from './createAuthor';
import { CreateAuthorController } from './createAuthorController';


//Je construit mon repo avec les entités dont j'ai besoin
const authorRepo = new AuthorRepo(entitiesObject);
const createAuthor = new CreateAuthor(authorRepo);
const createAuthorController = new CreateAuthorController(createAuthor);

export{createAuthor, createAuthorController};
