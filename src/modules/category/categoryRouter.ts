import { Router } from 'express'
import { createCategoryController } from "./useCases/createCategory"
// import { getCategoriesController } from "./useCases/getCategories"
// import { getCategoryByIdController } from "./useCases/getCategoryById"
// import { deleteCategoryController } from "./useCases/deleteCategory"
// import { updateCategoryController } from "./useCases/updateCategory"



const categoryRouter: Router = Router();


// categoryRouter.get('/', (req, res) => getCategoriesController.execute(req, res))
// categoryRouter.get('/:id', (req, res) => getCategoryByIdController.execute(req, res))
categoryRouter.post('/', (req, res) => createCategoryController.execute(req, res))
// categoryRouter.delete('/:id', (req, res) => deleteCategoryController.execute(req, res))
// categoryRouter.put('/:id', (req, res) => updateCategoryController.execute(req, res))

export { categoryRouter }