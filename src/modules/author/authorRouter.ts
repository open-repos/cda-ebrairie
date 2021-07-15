
import { Router } from 'express';
import {createAuthorController} from './useCases/createAuthor/index';
import {readAllAuthorsController} from './useCases/readAllAuthors/index';
import {deleteAuthorController} from './useCases/deleteAuthor/index';
import {editAuthorController} from './useCases/editAuthor/index';

const authorRouter : Router = Router();
 // POST -> /api/v1/authors/
authorRouter.post('/', (req, res) => createAuthorController.execute(req, res));
authorRouter.get('/', (req,res) => readAllAuthorsController.execute(req, res));
authorRouter.delete('/:id', (req,res) => deleteAuthorController.execute(req, res));
authorRouter.put('/:id', (req,res) => editAuthorController.execute(req, res));

export{ authorRouter};
