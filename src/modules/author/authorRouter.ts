import { Router } from 'express'
import { createAuthorController } from "./useCases/createAuthor"
// import { getAuthorsController } from "./useCases/getAuthors"
import { getAuthorByIdController } from "./useCases/getAuthorById"
// import { deleteAuthorController } from "./useCases/deleteAuthor"
// import { updateAuthorController } from "./useCases/updateAuthor"

const authorRouter: Router = Router();

// authorRouter.get('/', (req, res) => getAuthorsController.execute(req, res))
authorRouter.get('/:id', (req, res) => getAuthorByIdController.execute(req, res))
authorRouter.post('/', (req, res) => createAuthorController.execute(req, res))
// authorRouter.delete('/:id', (req, res) => deleteAuthorController.execute(req, res))
// authorRouter.put('/:id', (req, res) => updateAuthorController.execute(req, res))

export { authorRouter }