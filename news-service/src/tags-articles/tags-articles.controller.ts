import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TagsArticlesService } from './tags-articles.service';
import { CreateTagsArticleDto } from './dto/create-tags-article.dto';
import { UpdateTagsArticleDto } from './dto/update-tags-article.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('tags-articles')
export class TagsArticlesController {
  constructor(private readonly tagsArticlesService: TagsArticlesService) {}

  @GrpcMethod('TagsArticlesServiceGrpc', 'CreateTagArticle')
  create(data: CreateTagsArticleDto) {
    return this.tagsArticlesService.create(data);
  }

  @GrpcMethod('TagsArticlesServiceGrpc', 'GetAllTagArticles')
  findAll(_:any) {
    return this.tagsArticlesService.findAll();
  }

  @GrpcMethod('TagsArticlesServiceGrpc', 'GetTagArticle')
  findOne(data:{id:number}) {
    return this.tagsArticlesService.findOne(data.id);
  }

  @GrpcMethod('TagsArticlesServiceGrpc', 'UpdateTagArticle')
  update(data: { id: number } & UpdateTagsArticleDto) {
    return this.tagsArticlesService.update(data.id, data);
  }

  @GrpcMethod('TagsArticlesServiceGrpc', 'DeleteTagArticle')
  remove(data:{id:number}) {
    return this.tagsArticlesService.remove(data.id);
  }
}
