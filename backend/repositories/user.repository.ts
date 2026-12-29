import { BaseRepository } from "./base.repository.ts";
import { User } from "../models/user.ts";

interface CreateUserInput {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  countryCode: string;
  phone: string;
  imageUrl?: string;
}

class UserRepository extends BaseRepository<any> {
  constructor() {
    super(User);
  }

  public createUser = async (userInfo: CreateUserInput) => {
    const user = await this.model.create(userInfo);
    return user;
  };
}

export default UserRepository;
