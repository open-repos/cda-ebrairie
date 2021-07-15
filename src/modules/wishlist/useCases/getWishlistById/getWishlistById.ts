import { WishlistRepo } from "../../wishlistRepo";

export class GetWishlistById {
    private wishlistRepo: WishlistRepo

    constructor(wishlistRepo: WishlistRepo) {
        this.wishlistRepo = wishlistRepo
    }

    public async getWishlistById(id: any) {
       return await this.wishlistRepo.getWishlistById(id)
    }

}