import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TagsArticlesService } from './tags-articles.service';
import { CreateTagsArticleDto } from './dto/create-tags-article.dto';
import { UpdateTagsArticleDto } from './dto/update-tags-article.dto';

@Controller('tags-articles')
export class TagsArticlesController {
  constructor(private readonly tagsArticlesService: TagsArticlesService) {}

  @Post()
  create(@Body() createTagsArticleDto: CreateTagsArticleDto) {
    return this.tagsArticlesService.create(createTagsArticleDto);
  }

  @Get()
  findAll() {
    return this.tagsArticlesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tagsArticlesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTagsArticleDto: UpdateTagsArticleDto) {
    return this.tagsArticlesService.update(+id, updateTagsArticleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tagsArticlesService.remove(+id);
  }
}
