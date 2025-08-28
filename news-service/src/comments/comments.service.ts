import { Inject, Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment } from './entities/comment.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { type ClientGrpc } from '@nestjs/microservices';
import { ArticlesService } from 'src/articles/articles.service';

interface UserServiceClient {
  GetUserById(data: { id: number }): any;
}

@Injectable()
export class CommentsService {
  private userServiceClient: UserServiceClient;
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepository: Repository<Comment>,
    @Inject('USER_SERVICE')
    private client: ClientGrpc, 
    private readonly articlesService: ArticlesService,
  ) {}
  async create(createCommentDto: CreateCommentDto) {
    const user = await this.userServiceClient.GetUserById({ id: createCommentDto.userId });
    if (!user) {
      throw new Error('User not found');
    }
    const article = this.articlesService.findOne(createCommentDto.articleId);
    if (!article) {
      throw new Error('Article not found');
    }
    return this.commentRepository.save(createCommentDto);
  }

  findAll() {
    return this.commentRepository.find();
  }

  findOne(id: number) {
    return this.commentRepository.findOneBy({id});
  }

  update(id: number, updateCommentDto: UpdateCommentDto) {
    if(updateCommentDto.userId){
      const user = this.userServiceClient.GetUserById({id: updateCommentDto.userId});
      if (!user) {
        throw new Error('User not found');
      }
    }
    if(updateCommentDto.articleId){
      const article = this.articlesService.findOne(updateCommentDto.articleId);
      if (!article) {
        throw new Error('Article not found');
      }
    }
    return this.commentRepository.update(id, updateCommentDto);
  }

  remove(id: number) {
    return this.commentRepository.delete(id);
  }
}
