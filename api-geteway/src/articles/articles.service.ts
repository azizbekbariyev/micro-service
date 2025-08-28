import { Inject, Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import  type{ ClientGrpc } from '@nestjs/microservices';

interface ArticlesServiceGrpc {
  CreateArticle(data: CreateArticleDto): any;
  GetAllArticles(data:{}): any;
  GetArticle(data: {id: number}): any;
  UpdateArticle(data: {id:number} & UpdateArticleDto): any;
  DeleteArticle(data: {id: number}):any;
}

@Injectable()
export class ArticlesService {
  private articlesService: ArticlesServiceGrpc;

  constructor (
    @Inject('NEWS_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.articlesService = this.client.getService<ArticlesServiceGrpc>('ArticlesServiceGrpc');
  }

  create(createArticleDto: CreateArticleDto) {
    return this.articlesService.CreateArticle(createArticleDto);
  }

  findAll() {
    return this.articlesService.GetAllArticles({});
  }

  findOne(id: number) {
    return this.articlesService.GetArticle({id});
  }

  update(id: number, updateArticleDto: UpdateArticleDto) {
    return this.articlesService.UpdateArticle({id, ...updateArticleDto});
  }

  remove(id: number) {
    return this.articlesService.DeleteArticle({id});
  }
}
