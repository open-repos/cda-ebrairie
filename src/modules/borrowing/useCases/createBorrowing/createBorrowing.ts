import { BorrowingRepo } from "../../borrowingRepo";
import { borrowingProps } from '../../borrowingTypes'
import { MemberRepo } from "../../../member/memberRepo";
import { RessourceRepo } from "../../../ressource/ressourceRepo"

export class CreateBorrowing {
    private borrowingRepo: BorrowingRepo
    private memberRepo: MemberRepo
    private ressourceRepo: RessourceRepo

    constructor(borrowingRepo: BorrowingRepo, memberRepo: MemberRepo, ressourceRepo: RessourceRepo) {
        this.borrowingRepo = borrowingRepo
        this.memberRepo = memberRepo
        this.ressourceRepo = ressourceRepo
    }

    public async createBorrowing(props: borrowingProps) {
        
        const foundRessource = await this.ressourceRepo.getRessourceById(props.ressource)

        if (!foundRessource) {
            return {
              success: false,
              message: "Ressource does not exist",
            };
        }


        if (foundRessource.quantity <= 0 ) {
            return {
              success: false,
              message: "Ressource is not available",
            };
        }

        await this.ressourceRepo.updateRessource(props.ressource, {  
            title: foundRessource.title, 
            author: foundRessource.author, 
            category: foundRessource.category,
            type: foundRessource.type,
            quantity: foundRessource.quantity - 1
        })

        const foundMember = await this.memberRepo.getMemberById(props.member)


        props.member = foundMember
        props.ressource = foundRessource

        return await this.borrowingRepo.createBorrowing(props)
    }
}