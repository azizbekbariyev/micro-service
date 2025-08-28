import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @GrpcMethod('ArticlesServiceGrpc', 'CreateArticle')
  create(@Body() createArticleDto: CreateArticleDto) {
    return this.articlesService.create(createArticleDto);
  }

  @GrpcMethod('ArticlesServiceGrpc', 'GetAllArticles')
  findAll() {
    return this.articlesService.findAll();
  }

  @GrpcMethod('ArticlesServiceGrpc', 'GetArticle')
  findOne(data: {id: number}) {
    return this.articlesService.findOne(data.id);
  }

  @GrpcMethod('ArticlesServiceGrpc', 'UpdateArticle')
  update(data: { id: number } & UpdateArticleDto) {
    return this.articlesService.update(data.id, data);
  }

  @GrpcMethod('ArticlesServiceGrpc', 'DeleteArticle')
  remove(data: {id: number}) {
    return this.articlesService.remove(data.id);
  }
}
