import { MemberRepo } from "../../memberRepo";

export class GetMemberById {
    private memberRepo: MemberRepo

    constructor(memberRepo: MemberRepo) {
        this.memberRepo = memberRepo
    }

    public async getMemberById(id: any) {
       return await this.memberRepo.getMemberById(id)
    }

}