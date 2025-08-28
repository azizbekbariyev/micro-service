import { Injectable } from '@nestjs/common';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tag } from './entities/tag.entity';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag) private tagRepository: Repository<Tag>,
  ) {}
  async create(createTagDto: CreateTagDto) {
    const tag = this.tagRepository.create(createTagDto);
    const result = await this.tagRepository.save(tag);
    return {
      tag: result,
    }
  }

  async findAll() {
    const tags = await this.tagRepository.find();
    return {
      tags
    }
  }

  async findOne(id: number) {
    const tag = await this.tagRepository.findOneBy({id});
    return {
      tag
    }
  }

  async update(id: number, updateTagDto: UpdateTagDto) {
    const tag = await this.tagRepository.update(id, updateTagDto);
    return {
      tag
    }
  }

  async remove(id: number) {
    await this.tagRepository.delete(id);
    return {
      id
    }
  }
}
