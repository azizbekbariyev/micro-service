import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @GrpcMethod('CommentsServiceGrpc', 'CreateComment')

  create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }

  @GrpcMethod('CommentsServiceGrpc', 'GetAllComments')
  findAll() {
    return this.commentsService.findAll();
  }

  @GrpcMethod('CommentsServiceGrpc', 'GetComment')
  findOne(@Param('id') id: string) {
    return this.commentsService.findOne(+id);
  }

  @GrpcMethod('CommentsServiceGrpc', 'UpdateComment')
  update(@Param('id') id: string, @Body() updateCommentDto: UpdateCommentDto) {
    return this.commentsService.update(+id, updateCommentDto);
  }

  @GrpcMethod('CommentsServiceGrpc', 'DeleteComment')
  remove(@Param('id') id: string) {
    return this.commentsService.remove(+id);
  }
}
