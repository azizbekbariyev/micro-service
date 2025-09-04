import { Inject, Injectable } from '@nestjs/common';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { type ClientGrpc } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Like } from './entities/like.entity';
import { Repository } from 'typeorm';
import { ArticlesService } from 'src/articles/articles.service';
import { firstValueFrom } from 'rxjs';

interface UserServiceClient {
  GetUserById(data: { id: number }): any;
}

@Injectable()
export class LikesService {
  private userServiceClient: UserServiceClient;

  constructor(
    @Inject('USER_SERVICE')
    private client: ClientGrpc,
    @InjectRepository(Like) private likeRepository: Repository<Like>,
    private readonly articlesService: ArticlesService,
  ) {}

  onModuleInit() {
    this.userServiceClient =
      this.client.getService<UserServiceClient>('UserServiceGrpc');
  }

  async create(createLikeDto: CreateLikeDto) {
    const user = (await firstValueFrom(
      this.userServiceClient.GetUserById({ id: createLikeDto.userId }),
    )) as { user: { id: number } } | null;
    const article = await this.articlesService.findOne(createLikeDto.articleId);
    if (!article) {
      throw new Error('Article not found');
    }
    if (!user || !user.user.id) {
      throw new Error('User not found');
    }
    const like = this.likeRepository.create(createLikeDto);
    await this.likeRepository.save(like);
    return {
      like,
    };
  }

  async findAll() {
    const likes = await this.likeRepository.find();
    return {
      likes,
    };
  }

  async findOne(id: number) {
    const like = await this.likeRepository.findOneBy({ id });
    return {
      like,
    };
  }

  async update(id: number, updateLikeDto: UpdateLikeDto) {
    if (updateLikeDto.userId) {
      const user = await this.userServiceClient.GetUserById({
        id: updateLikeDto.userId,
      });
      if (!user) {
        throw new Error('User not found');
      }
    }
    if (updateLikeDto.articleId) {
      const article = this.articlesService.findOne(updateLikeDto.articleId);
      if (!article) {
        throw new Error('Article not found');
      }
    }
    const like = await this.likeRepository.update(id, updateLikeDto);
    return {
      like,
    };
  }

  async remove(id: number) {
    await this.likeRepository.delete(id);
    return {
      id,
    };
  }
}
