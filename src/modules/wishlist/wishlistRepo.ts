import { wishlistProps } from './wishlistTypes'

export class WishlistRepo {
    private entities: any

    constructor(entities: any) {
        this.entities = entities
    }

    public async createWishlist(wishlistProps: wishlistProps) {
        const WishlistEntity = this.entities.Wishlist
        return await WishlistEntity.create({ date: wishlistProps.date, member: wishlistProps.member, ressource: wishlistProps.ressource}).save()
    }

    // public async getWishlists() {
    //     const WishlistEntity = this.entities.Wishlist
    //     return await WishlistEntity.find()
    // }

    public async getWishlistById(id: any) {
        const WishlistEntity = this.entities.Wishlist
        return await WishlistEntity.findOne({where: {id: id}})
    }

    public async getWishlistsByMember(member: any) {
        const WishlistEntity = this.entities.Wishlist
        return await WishlistEntity.findOne({where: {member: member}})
    }

    public async getWishlistByRessource(ressource: any) {
        const WishlistEntity = this.entities.Wishlist
        return await WishlistEntity.findOne({where: {ressource: ressource}})
    }

    public async deleteWishlist(id: any) {
        const WishlistEntity = this.entities.Wishlist
        return await WishlistEntity.delete({id: id})
    }

    // public async updateWishlist(id: any, newProps: wishlistProps) {
    //     const WishlistEntity = this.entities.Wishlist
    //     return await WishlistEntity.update({id: id}, newProps)
    // }
}