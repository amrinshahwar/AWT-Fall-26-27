import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/users.entity";
import { Repository } from "typeorm";
import { CreateUserDto } from "./dto/user.dto";


@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) { }

  async createUser(dto: CreateUserDto) {
    try {
      const user = await this.userRepository.create(dto);
      return await this.userRepository.save(user);
    }
    catch (error) {
      throw error;
    }
  }

}
