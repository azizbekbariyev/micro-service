import { Inject, Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { type ClientGrpc } from '@nestjs/microservices';

interface CommentsServiceGrpc {
  CreateComment(data: CreateCommentDto): any;
  GetAllComments(data: {}): any;
  GetComment(data: { id: number }): any;
  UpdateComment(data: { id: number } & UpdateCommentDto): any;
  DeleteComment(data: { id: number }): any;
}

@Injectable()
export class CommentsService {
  private commentsService: CommentsServiceGrpc;

  constructor(
    @Inject('COMMENTS_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.commentsService = this.client.getService<CommentsServiceGrpc>(
      'CommentsServiceGrpc',
    );
  }

  create(createCommentDto: CreateCommentDto) {
    return this.commentsService.CreateComment(createCommentDto);
  }

  findAll() {
    return this.commentsService.GetAllComments({});
  }

  findOne(id: number) {
    return this.commentsService.GetComment({ id });
  }

  update(id: number, updateCommentDto: UpdateCommentDto) {
    return this.commentsService.UpdateComment({ id, ...updateCommentDto });
  }

  remove(id: number) {
    return this.commentsService.DeleteComment({ id });
  }
}
