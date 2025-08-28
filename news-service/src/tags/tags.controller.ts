import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TagsService } from './tags.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @GrpcMethod('TagsServiceGrpc', 'TagCreate')
  create(data: CreateTagDto) {
    return this.tagsService.create(data);
  }

  @GrpcMethod('TagsServiceGrpc', 'TagFindAll')
  findAll(_:any) {
    return this.tagsService.findAll();
  }

  @GrpcMethod('TagsServiceGrpc', 'TagFindOne')
  findOne(data:{id:number}) {
    return this.tagsService.findOne(data.id);
  }

  @GrpcMethod('TagsServiceGrpc', 'TagUpdate')
  update(data: { id: number } & UpdateTagDto) {
    return this.tagsService.update(data.id, data);
  }

  @GrpcMethod('TagsServiceGrpc', 'TagRemove')
  remove(data:{id:number}) {
    return this.tagsService.remove(data.id);
  }
}
