import { Module } from '@nestjs/common';
import { CommentsModule } from './comments/comments.module';
import { LikesModule } from './likes/likes.module';
import { ArticlesModule } from './articles/articles.module';
import { TagsModule } from './tags/tags.module';
import { CategoriesModule } from './categories/categories.module';
import { TagsArticlesModule } from './tags-articles/tags-articles.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Article } from './articles/entities/article.entity';
import { Category } from './categories/entities/category.entity';
import { Comment } from './comments/entities/comment.entity';
import { Like } from './likes/entities/like.entity';
import { Tag } from './tags/entities/tag.entity';
import { TagsArticle } from './tags-articles/entities/tags-article.entity';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'azizbek',
      database: 'user_service',
      entities: [Article, Category, Comment, Like, Tag, TagsArticle],
      synchronize: true,
    }),
    CommentsModule,
    LikesModule,
    ArticlesModule,
    TagsModule,
    CategoriesModule,
    TagsArticlesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
