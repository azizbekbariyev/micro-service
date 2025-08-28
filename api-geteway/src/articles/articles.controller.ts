import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { Observable } from 'rxjs';

interface CreateArticleResponse{
  id: number;
  title: string;
  content: string;
  createdAt: string;
  authorId: number;
  categoryId: number;
}

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  create(@Body() createArticleDto: CreateArticleDto): Observable<CreateArticleResponse> {
    return this.articlesService.create(createArticleDto);
  }

  @Get()
  findAll(): Observable<CreateArticleResponse> {
    return this.articlesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.articlesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto): Observable<CreateArticleResponse> {
    return this.articlesService.update(+id, updateArticleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Observable<CreateArticleResponse> {
    return this.articlesService.remove(+id);
  }
}
