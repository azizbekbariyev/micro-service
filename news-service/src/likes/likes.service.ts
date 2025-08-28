import { Inject, Injectable } from '@nestjs/common';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { type ClientGrpc } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Like } from './entities/like.entity';
import { Repository } from 'typeorm';
import { ArticlesService } from 'src/articles/articles.service';

interface UserServiceClient {
  GetUserById(data:{id:number}):any;
}

@Injectable()
export class LikesService {
  private userServiceClient: UserServiceClient;

  constructor(
    @Inject('USER_SERVICE')
    private client: ClientGrpc,
    @InjectRepository(Like) private likeRepository: Repository<Like>,
    private readonly articlesService: ArticlesService,
  ) {};


  async create(createLikeDto: CreateLikeDto) {
    const user = await this.userServiceClient.GetUserById({id: createLikeDto.userId});
    const article = this.articlesService.findOne(createLikeDto.newsId);
    if (!article) {
      throw new Error('Article not found');
    }
    if (!user) {
      throw new Error('User not found');
    }
    return this.likeRepository.save(createLikeDto);
  }

  findAll() {
    return this.likeRepository.find();
  }

  findOne(id: number) {
    return this.likeRepository.findOneBy({id});
  }

  async update(id: number, updateLikeDto: UpdateLikeDto) {
    if(updateLikeDto.userId){
      const user = await this.userServiceClient.GetUserById({id: updateLikeDto.userId});
      if (!user) {
        throw new Error('User not found');
      }
    }
    if(updateLikeDto.newsId){
      const article = this.articlesService.findOne(updateLikeDto.newsId);
      if (!article) {
        throw new Error('Article not found');
      }
    }
    return this.likeRepository.update(id, updateLikeDto);
  }

  remove(id: number) {
    return `This action removes a #${id} like`;
  }
}
