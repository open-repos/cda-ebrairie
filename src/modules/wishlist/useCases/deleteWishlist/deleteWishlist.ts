import { WishlistRepo } from "../../wishlistRepo";

export class DeleteWishlist{
    private wishlistRepo: WishlistRepo

    constructor(wishlistRepo: WishlistRepo) {
        this.wishlistRepo = wishlistRepo
    }

    public async deleteWishlist(id: any) {
        return await this.wishlistRepo.deleteWishlist(id)
    }
}