import { Inject, Injectable } from '@nestjs/common';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { type ClientGrpc } from '@nestjs/microservices';

interface TagsServiceGrpc {
  TagCreate(data: CreateTagDto): any
  TagFindAll(data:{}): any
  TagFindOne(data: {id: number}): any
  TagUpdate(data: { id: number } & UpdateTagDto): any
  TagRemove(data: {id: number}): any
} 

@Injectable()
export class TagsService {
  private tagsService: TagsServiceGrpc

  constructor(
    @Inject('NEWS_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.tagsService = this.client.getService<TagsServiceGrpc>('TagsServiceGrpc');
  }

  create(createTagDto: CreateTagDto) {
    return this.tagsService.TagCreate(createTagDto);
  }

  findAll() {
    return this.tagsService.TagFindAll({});
  }

  findOne(id: number) {
    return this.tagsService.TagFindOne({id});
  }

  update(id: number, updateTagDto: UpdateTagDto) {
    return this.tagsService.TagUpdate({id, ...updateTagDto});
  }

  remove(id: number) {
    return this.tagsService.TagRemove({id});
  }
}
