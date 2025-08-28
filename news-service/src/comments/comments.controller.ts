import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @GrpcMethod('CommentsServiceGrpc', 'CreateComment')
  create(data: CreateCommentDto) {
    return this.commentsService.create(data);
  }

  @GrpcMethod('CommentsServiceGrpc', 'GetAllComments')
  findAll(_:any) {
    return this.commentsService.findAll();
  }

  @GrpcMethod('CommentsServiceGrpc', 'GetComment')
  findOne(data:{id:number}) {
    return this.commentsService.findOne(data.id);
  }

  @GrpcMethod('CommentsServiceGrpc', 'UpdateComment')
  update(data: { id: number } & UpdateCommentDto) {
    return this.commentsService.update(data.id, data);
  }

  @GrpcMethod('CommentsServiceGrpc', 'DeleteComment')
  remove(data: {id:number}) {
    return this.commentsService.remove(data.id);
  }
}
