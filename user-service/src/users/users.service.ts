import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>
  ) {}
  async create(createUserDto: CreateUserDto) {
    const hashed_password = bcrypt.hashSync(createUserDto.hashedPassword, 10);
    const newUser = this.userRepository.create({
      ...createUserDto,
      hashedPassword: hashed_password
    })
    console.log(createUserDto)
    const user = await this.userRepository.save(newUser);
    return {user}
  }

  async findAll() {
    const users = await this.userRepository.find();
    return {users}
  }

  async findOne(id: number) {
    const user = await this.userRepository.findOneBy({id});
    return {user}
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.update(id, updateUserDto);
    return {user}
  }

  async remove(id: number) {
    await this.userRepository.delete(id);
    return {id}
  }

  async findByLink(link: string) {
    const user = await this.userRepository.findOneBy({activationLink:link});
    return {user}
  }

  async findByEmail(email: string) {
    const user = await this.userRepository.findOneBy({email});
    return {user}
  }

  async updateRefreshToken(id: number, hashedRefreshToken: string) {
    const user = await this.userRepository.update(id, {hashedRefreshToken});
    return {user}
  }

  async clearRefreshToken(id: number) {
    const user = await this.userRepository.update(id, {hashedRefreshToken: ""});
    return {user}
  }
}
