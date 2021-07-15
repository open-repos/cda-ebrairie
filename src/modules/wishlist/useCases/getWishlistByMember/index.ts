import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { WishlistRepo } from '../../wishlistRepo'
import { GetWishlistsByMember } from './getWishlistByMember'
import { GetWishlistsByMemberController } from './getWishlistByMemberController'

const wishlistRepo = new WishlistRepo(entitiesObject)
const getWishlistsByMember = new GetWishlistsByMember(wishlistRepo)
const getWishlistsByMemberController = new GetWishlistsByMemberController(getWishlistsByMember)

export { getWishlistsByMember, getWishlistsByMemberController }