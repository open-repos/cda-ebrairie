import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { RessourceRepo } from '../../ressourceRepo'
import { CreateRessource } from './createRessource'
import { CreateRessourceController } from './createRessourceController'
import { TypeRepo } from "../../../type/typeRepo"
import { CategoryRepo } from "../../../category/categoryRepo"
import { AuthorRepo } from "../../../author/authorRepo"


const ressourceRepo = new RessourceRepo(entitiesObject)
const typeRepo = new TypeRepo(entitiesObject)
const categoryRepo = new CategoryRepo(entitiesObject)
const authorRepo = new AuthorRepo(entitiesObject)
const createRessource = new CreateRessource(ressourceRepo, typeRepo, categoryRepo, authorRepo)
const createRessourceController = new CreateRessourceController(createRessource)

export { createRessource, createRessourceController }