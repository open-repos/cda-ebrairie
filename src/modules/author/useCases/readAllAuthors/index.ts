import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { AuthorRepo } from '../../authorRepo';
import { ReadAllAuthors } from './readAllAuthors';
import { ReadAllAuthorsController } from './readAllAuthorsController';


//Je construit mon repo avec les entités dont j'ai besoin
const authorRepo = new AuthorRepo(entitiesObject);
const readAllAuthors = new ReadAllAuthors(authorRepo);
const readAllAuthorsController = new ReadAllAuthorsController(readAllAuthors);

export{readAllAuthors, readAllAuthorsController};