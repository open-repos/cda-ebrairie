import { createMemberProps } from "./memberTypes";

export class MemberRepo {
  private entities: any;

  constructor(entities: any) {
    this.entities = entities;
  }

  public async create(memberProps: createMemberProps) {
    const MemberEntity = this.entities.Member;

    const exists = await this.exists(memberProps.email);

    if (!exists) {
      await MemberEntity.create(memberProps).save();
    }

    return;
  }

  public async exists(email: string): Promise<boolean> {
    const MemberEntity = this.entities.Member;

    const result = await MemberEntity.findOne({ email: email });

    return !!result === true;
  }

  public async getMemberByEmail(email: string) {
    const MemberEntity = this.entities.Member;

    const result = await MemberEntity.findOne({ email: email });

    return result;
  }

  public async getMemberById(id: any) {
    const MemberEntity = this.entities.Member;

    const result = await MemberEntity.findOne({ id: id });

    return result;
  }
}
