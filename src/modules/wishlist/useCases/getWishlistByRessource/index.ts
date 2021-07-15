import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { WishlistRepo } from '../../wishlistRepo'
import { GetWishlistByRessource } from './getWishlistByRessource'
import { GetWishlistByRessourceController } from './getWishlistByRessourceController'

const wishlistRepo = new WishlistRepo(entitiesObject)
const getWishlistByRessource = new GetWishlistByRessource(wishlistRepo)
const getWishlistByRessourceController = new GetWishlistByRessourceController(getWishlistByRessource)

export { getWishlistByRessource, getWishlistByRessourceController }