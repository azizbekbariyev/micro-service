import { Inject, Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment } from './entities/comment.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { type ClientGrpc } from '@nestjs/microservices';
import { ArticlesService } from 'src/articles/articles.service';
import { firstValueFrom } from 'rxjs';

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

  onModuleInit() {
    this.userServiceClient =
      this.client.getService<UserServiceClient>('UserServiceGrpc');
  }
  async create(createCommentDto: CreateCommentDto) {
    const user:any = await firstValueFrom(this.userServiceClient.GetUserById({id: createCommentDto.userId})) as {user: {id: number, role: string}};
    if (!user || !user.user.id) {
      throw new Error('User not found')
    }
    if(user.user.role === 'author'){
      throw new Error('User is an author');
    }
    const article = this.articlesService.findOne(createCommentDto.articleId);
    if (!article) {
      throw new Error('Article not found');
    }
    const comment = this.commentRepository.create(createCommentDto);
    const savedComment = await this.commentRepository.save(comment);
    return {
      comment: savedComment
    }
  }

  async findAll() {
    const comments = await this.commentRepository.find();
    return {
      comments
    }
  }

  async findOne(id: number) {
    const comment = await this.commentRepository.findOneBy({id});
    return {
      comment
    }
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
    const comment = this.commentRepository.update(id, updateCommentDto);
    return {
      comment
    }
  }

  async remove(id: number) {
    await this.commentRepository.delete(id);
    return {
      id
    }
  }
}
