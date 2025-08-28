import { Inject, Injectable } from '@nestjs/common';
import { CreateTagsArticleDto } from './dto/create-tags-article.dto';
import { UpdateTagsArticleDto } from './dto/update-tags-article.dto';
import { type ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

interface TagsArticlesServiceGrpc {
  CreateTagArticle(createTagsArticleDto: CreateTagsArticleDto): string;
  GetAllTagArticles(data:{}): string;
  GetTagArticle(data:{id:number}): string;
  UpdateTagArticle(data: { id: number } & UpdateTagsArticleDto): string;
  DeleteTagArticle(data: {id:number}): string;
}

@Injectable()
export class TagsArticlesService {
  private tagsArticlesService: TagsArticlesServiceGrpc;

  constructor(
    @Inject('TAG_ARTICLES_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.tagsArticlesService = this.client.getService<TagsArticlesServiceGrpc>('TagsArticlesServiceGrpc');
  }

  create(createTagsArticleDto: CreateTagsArticleDto) {
    return this.tagsArticlesService.CreateTagArticle(createTagsArticleDto);
  }

  findAll() {
    return this.tagsArticlesService.GetAllTagArticles({});
  }

  findOne(id: number) {
    return this.tagsArticlesService.GetTagArticle({id});
  }

  update(id: number, updateTagsArticleDto: UpdateTagsArticleDto) {
    return this.tagsArticlesService.UpdateTagArticle({ id, ...updateTagsArticleDto });
  }

  remove(id: number) {
    return this.tagsArticlesService.DeleteTagArticle({id});
  }
}
