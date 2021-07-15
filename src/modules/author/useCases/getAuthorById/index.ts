import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { AuthorRepo } from '../../authorRepo'
import { GetAuthorById } from './getAuthorById'
import { GetAuthorByIdController } from './getAuthorByIdController'

const authorRepo = new AuthorRepo(entitiesObject)
const getAuthorById = new GetAuthorById(authorRepo)
const getAuthorByIdController = new GetAuthorByIdController(getAuthorById)

export { getAuthorById, getAuthorByIdController }