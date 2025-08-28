import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LikesService } from './likes.service';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('likes')
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @GrpcMethod('LikesServiceGrpc', 'CreateLike')
  create(@Body() createLikeDto: CreateLikeDto) {
    return this.likesService.create(createLikeDto);
  }

  @GrpcMethod('LikesServiceGrpc', 'GetAllLikes')
  findAll() {
    return this.likesService.findAll();
  }

  @GrpcMethod('LikesServiceGrpc', 'FindOneLike')
  findOne(@Param('id') id: string) {
    return this.likesService.findOne(+id);
  }

  @GrpcMethod('LikesServiceGrpc', 'UpdateLike')
  update(@Param('id') id: string, @Body() updateLikeDto: UpdateLikeDto) {
    return this.likesService.update(+id, updateLikeDto);
  }

  @GrpcMethod('LikesServiceGrpc', 'RemoveLike')
  remove(@Param('id') id: string) {
    return this.likesService.remove(+id);
  }
}
