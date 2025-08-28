import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTagsArticleDto } from './dto/create-tags-article.dto';
import { UpdateTagsArticleDto } from './dto/update-tags-article.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TagsArticle } from './entities/tags-article.entity';
import { Repository } from 'typeorm';
import { TagsService } from 'src/tags/tags.service';
import { ArticlesService } from 'src/articles/articles.service';

@Injectable()
export class TagsArticlesService {
  constructor(
    @InjectRepository(TagsArticle)
    private tagsArticleRepository: Repository<TagsArticle>,
    private readonly tagService: TagsService,
    private readonly articleService: ArticlesService,
  ) {}

  async create(createTagsArticleDto: CreateTagsArticleDto) {
    try {
      const tag = await this.tagService.findOne(createTagsArticleDto.tagId);
      if (!tag) {
        throw new NotFoundException(
          `Tag with ID ${createTagsArticleDto.tagId} not found`,
        );
      }

      const article = this.articleService.findOne(
        createTagsArticleDto.articleId,
      );
      if (!article) {
        throw new NotFoundException(
          `Article with ID ${createTagsArticleDto.articleId} not found`,
        );
      }

      const existingRelation = await this.tagsArticleRepository.findOne({
        where: {
          tag: { id: createTagsArticleDto.tagId },
          article: { id: createTagsArticleDto.articleId },
        },
      });

      if (existingRelation) {
        throw new NotFoundException(
          'This tag is already assigned to this article',
        );
      }

      const tagsArticle = this.tagsArticleRepository.create({
        tag: { id: createTagsArticleDto.tagId },
        article: { id: createTagsArticleDto.articleId },
      });
      const relation = await this.tagsArticleRepository.save(tagsArticle);

      return {
        id: tagsArticle.id,
        tagId: tagsArticle.tag.id,
        articleId: tagsArticle.article.id,
      };
    } catch (error) {
      throw new NotFoundException(
        error.message || 'Failed to create tag-article relation',
      );
    }
  }

  async findAll() {
    const relations = await this.tagsArticleRepository.find({});
    console.log(relations);
    return {
      relations,
    }
  }

  async findOne(id: number) {
    const relation = await this.tagsArticleRepository.findOne({
      where: { id },
      
    });

    if (!relation) {
      throw new NotFoundException(
        `Tag-Article relation with ID ${id} not found`,
      );
    }

    return relation;
  }

  async update(id: number, updateTagsArticleDto: UpdateTagsArticleDto) {
    const relation = await this.findOne(id);

    if (updateTagsArticleDto.tagId) {
      const tag = await this.tagService.findOne(updateTagsArticleDto.tagId);
      if (!tag) {
        throw new NotFoundException(
          `Tag with ID ${updateTagsArticleDto.tagId} not found`,
        );
      }
    }

    if (updateTagsArticleDto.articleId) {
      const article = this.articleService.findOne(
        updateTagsArticleDto.articleId,
      );
      if (!article) {
        throw new NotFoundException(
          `Article with ID ${updateTagsArticleDto.articleId} not found`,
        );
      }
    }

    const updateData: Partial<TagsArticle> = {};
    if (updateTagsArticleDto.tagId) {
      updateData.tag = { id: updateTagsArticleDto.tagId } as any;
    }
    if (updateTagsArticleDto.articleId) {
      updateData.article = { id: updateTagsArticleDto.articleId } as any;
    }
    await this.tagsArticleRepository.update(id, updateData);

    return this.findOne(id);
  }

  async remove(id: number) {
    await this.tagsArticleRepository.delete(id);
    return {
      id,
    };
  }

  async findTagsByArticleId(articleId: number) {
    const relations = await this.tagsArticleRepository.find({
      where: { article: { id: articleId } },
      relations: ['tag'],
    });
    return relations.map((relation) => relation.tag);
  }

  async findArticlesByTagId(tagId: number) {
    const relations = await this.tagsArticleRepository.find({
      where: { tag: { id: tagId } },
      relations: ['article'],
    });
    return relations.map((relation) => relation.article);
  }
}
