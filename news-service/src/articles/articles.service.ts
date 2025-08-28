import { Inject, Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Article } from './entities/article.entity';
import { Repository } from 'typeorm';
import { type ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CategoriesService } from 'src/categories/categories.service';

interface UserServiceClientGrpc {
  GetUserById(data: { id: number }): any;
}

interface User {
  id: number;
  role: string;
}

@Injectable()
export class ArticlesService {
  private userServiceClient: UserServiceClientGrpc;

  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    @Inject('USER_SERVICE')
    private client: ClientGrpc,
    private readonly categoryService: CategoriesService,
  ) {}

  onModuleInit() {
    this.userServiceClient =
      this.client.getService<UserServiceClientGrpc>('UserServiceGrpc');
  }

  async create(createArticleDto: CreateArticleDto) {
    const res = await firstValueFrom(
      this.userServiceClient.GetUserById({ id: createArticleDto.authorId }),
    );
    const user = (res as { user: User }).user;
    if (!user) {
      throw new Error('User not found');
    }
    if (user.role !== 'author') {
      throw new Error('User is not an author');
    }
    const category = await this.categoryService.findOne(createArticleDto.categoryId);
    if (!category) {
      throw new Error('Category not found');
    }
    const article = this.articleRepository.create(createArticleDto);
    const savedArticle = await this.articleRepository.save(article);
    return {
      article: savedArticle,
    }
  }

  async findAll() {
    const articles = await this.articleRepository.find();
    return {
      articles,
    };
  }

  async findOne(id: number) {
    const article = await this.articleRepository.findOneBy({ id });
    console.log(article, "articles", id, "ID")
    return {
      article,
    }
  }

  async update(id: number, updateArticleDto: UpdateArticleDto) {
    if (updateArticleDto.authorId) {
      const user = this.userServiceClient.GetUserById({
        id: updateArticleDto.authorId,
      });
      if (!user) {
        throw new Error('User not found');
      }
      if (user.role !== 'author') {
        throw new Error('User is not an author');
      }
    }
    if (updateArticleDto.categoryId) {
      const category = await this.categoryService.findOne(updateArticleDto.categoryId);
      if (!category) {
        throw new Error('Category not found');
      }
    }
    const article = await this.articleRepository.update(id, updateArticleDto);
    return {
      article
    }
  }

  async remove(id: number) {
    await this.articleRepository.delete(id);
    return {
      id,
    }
  }
}
