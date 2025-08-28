import { Module } from '@nestjs/common';
import { TagsArticlesService } from './tags-articles.service';
import { TagsArticlesController } from './tags-articles.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TagsArticle } from './entities/tags-article.entity';
import { TagsModule } from 'src/tags/tags.module';
import { ArticlesModule } from 'src/articles/articles.module';

@Module({
  imports:[TypeOrmModule.forFeature([TagsArticle]), TagsModule, ArticlesModule],
  controllers: [TagsArticlesController],
  providers: [TagsArticlesService],
})
export class TagsArticlesModule {}
