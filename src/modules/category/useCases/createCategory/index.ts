import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { CategoryRepo } from '../../categoryRepo'
import { CreateCategory } from './createCategory'
import { CreateCategoryController } from './createCategoryController'
import { TypeRepo } from "../../../type/typeRepo"

const categoryRepo = new CategoryRepo(entitiesObject)
const typeRepo = new TypeRepo(entitiesObject)
const createCategory = new CreateCategory(categoryRepo, typeRepo)
const createCategoryController = new CreateCategoryController(createCategory)

export { createCategory, createCategoryController }