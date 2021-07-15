import { WishlistRepo } from "../../wishlistRepo";

export class GetWishlistsByMember {
    private wishlistRepo: WishlistRepo

    constructor(wishlistRepo: WishlistRepo) {
        this.wishlistRepo = wishlistRepo
    }

    public async getWishlistsByMember(member: number|string) {
       return await this.wishlistRepo.getWishlistsByMember(member)
    }

}