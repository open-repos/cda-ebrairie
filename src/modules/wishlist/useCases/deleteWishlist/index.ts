import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { WishlistRepo } from '../../wishlistRepo'
import { DeleteWishlist } from './deleteWishlist'
import { DeleteWishlistController } from './deleteWishlistController'

const wishlistRepo = new WishlistRepo(entitiesObject)
const deleteWishlist = new DeleteWishlist(wishlistRepo)
const deleteWishlistController = new DeleteWishlistController(deleteWishlist)

export { deleteWishlist, deleteWishlistController }