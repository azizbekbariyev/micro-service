import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LikesService } from './likes.service';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('likes')
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @GrpcMethod('LikesServiceGrpc', 'CreateLike')
  create(data: CreateLikeDto) {
    return this.likesService.create(data);
  }

  @GrpcMethod('LikesServiceGrpc', 'GetAllLikes')
  findAll(_:any) {
    return this.likesService.findAll();
  }

  @GrpcMethod('LikesServiceGrpc', 'FindOneLike')
  findOne(data:{id:number}) {
    return this.likesService.findOne(data.id);
  }

  @GrpcMethod('LikesServiceGrpc', 'UpdateLike')
  update(data: { id: number } & UpdateLikeDto) {
    return this.likesService.update(data.id, data);
  }

  @GrpcMethod('LikesServiceGrpc', 'RemoveLike')
  remove(data:{id:number}) {
    return this.likesService.remove(data.id);
  }
}
