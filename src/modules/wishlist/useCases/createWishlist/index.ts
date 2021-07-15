import { entitiesObject } from '../../../../app/database/typeorm/entities'
import { WishlistRepo } from '../../wishlistRepo'
import { CreateWishlist } from './createWishlist'
import { CreateWishlistController } from './createWishlistController'
import { MemberRepo } from "../../../member/memberRepo"
import { RessourceRepo } from '../../../ressource/ressourceRepo'

const wishlistRepo = new WishlistRepo(entitiesObject)
const memberRepo = new MemberRepo(entitiesObject)
const ressourceRepo = new RessourceRepo(entitiesObject)
const createWishlist = new CreateWishlist(wishlistRepo, memberRepo, ressourceRepo)
const createWishlistController = new CreateWishlistController(createWishlist)

export { createWishlist, createWishlistController }