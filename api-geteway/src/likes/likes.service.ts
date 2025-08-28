import { Inject, Injectable } from '@nestjs/common';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { type ClientGrpc } from '@nestjs/microservices';

interface LikeServiceGrpc {
  CreateLike(data: CreateLikeDto): any;
  GetAllLikes(data: {}): any;
  FindOneLike(data: { id: number }): any;
  UpdateLike(data: { id: number } & UpdateLikeDto): any;
  RemoveLike(data: { id: number }): any;
}

@Injectable()
export class LikesService {
  private likeService: LikeServiceGrpc

  constructor(
    @Inject('LIKES_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.likeService = this.client.getService<LikeServiceGrpc>('LikesServiceGrpc');
  }
  create(createLikeDto: CreateLikeDto) {
    return this.likeService.CreateLike(createLikeDto);
  }

  findAll() {
    return this.likeService.GetAllLikes({});
  }

  findOne(id: number) {
    return this.likeService.FindOneLike({id});
  }

  update(id: number, updateLikeDto: UpdateLikeDto) {
    return this.likeService.UpdateLike({id, ...updateLikeDto});
  }

  remove(id: number) {
    return this.likeService.RemoveLike({id});
  }
}
