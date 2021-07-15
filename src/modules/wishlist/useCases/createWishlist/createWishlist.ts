import { WishlistRepo } from "../../wishlistRepo";
import { wishlistProps } from '../../wishlistTypes'
import { MemberRepo } from "../../../member/memberRepo";
import { RessourceRepo } from "../../../ressource/ressourceRepo"

export class CreateWishlist {
    private wishlistRepo: WishlistRepo
    private memberRepo: MemberRepo
    private ressourceRepo: RessourceRepo

    constructor(wishlistRepo: WishlistRepo, memberRepo: MemberRepo, ressourceRepo: RessourceRepo) {
        this.wishlistRepo = wishlistRepo
        this.memberRepo = memberRepo
        this.ressourceRepo = ressourceRepo
    }

    public async createWishlist(props: wishlistProps) {
        
        const foundRessource = await this.ressourceRepo.getRessourceById(props.ressource)

        if (!foundRessource) {
            return {
              success: false,
              message: "Ressource does not exist",
            };
        }

        const foundMember = await this.memberRepo.getMemberById(props.member)


        props.member = foundMember
        props.ressource = foundRessource

        return await this.wishlistRepo.createWishlist(props)
    }
}