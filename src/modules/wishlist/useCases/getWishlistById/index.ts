import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { WishlistRepo } from '../../wishlistRepo'
import { GetWishlistById } from './getWishlistById'
import { GetWishlistByIdController } from './getWishlistByIdController'

const wishlistRepo = new WishlistRepo(entitiesObject)
const getWishlistById = new GetWishlistById(wishlistRepo)
const getWishlistByIdController = new GetWishlistByIdController(getWishlistById)

export { getWishlistById, getWishlistByIdController }