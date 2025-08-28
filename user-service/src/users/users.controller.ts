import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @GrpcMethod('UserServiceGrpc', 'CreateUser')
  create(data: CreateUserDto) {
    console.log(data)
    return this.usersService.create(data);
  }

  @GrpcMethod('UserServiceGrpc', 'GetAllUsers')
  findAll(_:any) {
    return this.usersService.findAll();
  }

  @GrpcMethod('UserServiceGrpc', 'GetUserById')
  @Get(':id')
  findOne(data:{id:number}) {
    return this.usersService.findOne(data.id);
  }

  @GrpcMethod('UserServiceGrpc', 'UpdateUser')
  update(data: { id: number } & UpdateUserDto) {
    return this.usersService.update(data.id, data);
  }

  @GrpcMethod('UserServiceGrpc', 'DeleteUser')
  remove(data:{id:number}) {
    return this.usersService.remove(data.id);
  }

  @GrpcMethod('UserServiceGrpc', 'FindByLink')
  findByLink(data:{link:string}) {
    return this.usersService.findByLink(data.link);
  }

  @GrpcMethod('UserServiceGrpc', 'GetUserByEmail')
  findByEmail(data:{email:string}) {
    return this.usersService.findByEmail(data.email);
  }

  @GrpcMethod('UserServiceGrpc', 'UpdateRefreshToken')
  updateRefreshToken(data: { id: number; hashedRefreshToken: string }) {
    return this.usersService.updateRefreshToken(data.id, data.hashedRefreshToken);
  }

  @GrpcMethod('UserServiceGrpc', 'ClearRefreshToken')
  clearRefreshToken(data: { id: number }) {
    return this.usersService.clearRefreshToken(data.id);
  }
}
