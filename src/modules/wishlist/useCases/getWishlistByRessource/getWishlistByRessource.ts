import { WishlistRepo } from "../../wishlistRepo";

export class GetWishlistByRessource {
    private wishlistRepo: WishlistRepo

    constructor(wishlistRepo: WishlistRepo) {
        this.wishlistRepo = wishlistRepo
    }

    public async getWishlistByRessource(ressource: any) {
       return await this.wishlistRepo.getWishlistByRessource(ressource)
    }

}