import { Router } from 'express'
import { createWishlistController } from "./useCases/createWishlist"
// import { getWishlistsController } from "./useCases/getWishlists"
import { getWishlistByIdController } from "./useCases/getWishlistById"
import { getWishlistByRessourceController } from "./useCases/getWishlistByRessource"
import { getWishlistsByMemberController } from "./useCases/getWishlistByMember"
import { deleteWishlistController } from "./useCases/deleteWishlist"
// import { updateWishlistController } from "./useCases/updateWishlist"

const wishlistRouter: Router = Router();

// wishlistRouter.get('/', (req, res) => getWishlistsController.execute(req, res))
wishlistRouter.get('/:id', (req, res) => getWishlistByIdController.execute(req, res))
wishlistRouter.post('/', (req, res) => createWishlistController.execute(req, res))
wishlistRouter.delete('/:id', (req, res) => deleteWishlistController.execute(req, res))
wishlistRouter.get('/member/:member', (req, res) => getWishlistsByMemberController.execute(req, res))
wishlistRouter.get('/ressource/:ressource', (req, res) => getWishlistByRessourceController.execute(req, res) )
// wishlistRouter.put('/:id', (req, res) => updateWishlistController.execute(req, res))

export { wishlistRouter }