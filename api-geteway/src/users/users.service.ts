import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { type ClientGrpc } from '@nestjs/microservices';

interface UserServiceClientGrpc {
  CreateUser(data: CreateUserDto): any;
  GetAllUsers(data: {}): any;
  GetUserById(data: { id: number }): any;
  UpdateUser(data: { id: number } & UpdateUserDto): any;
  DeleteUser(data: { id: number }): any;
  FindByLink(data: { link: string }): any;
}

@Injectable()
export class UsersService {
  private userServiceClient: UserServiceClientGrpc;

  constructor(
    @Inject('USER_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.userServiceClient =
      this.client.getService<UserServiceClientGrpc>('UserServiceGrpc'); 
  }
  create(createUserDto: CreateUserDto) {
    console.log(createUserDto)
    return this.userServiceClient.CreateUser(createUserDto);
  }

  findAll() {
    return this.userServiceClient.GetAllUsers({});
  }

  findOne(id: number) {
    return this.userServiceClient.GetUserById({ id });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.userServiceClient.UpdateUser({ id, ...updateUserDto });
  }

  remove(id: number) {
    return this.userServiceClient.DeleteUser({ id });
  }
}
