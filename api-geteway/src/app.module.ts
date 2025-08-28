import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { ArticlesModule } from './articles/articles.module';
import { CategoriesModule } from './categories/categories.module';
import { CommentsModule } from './comments/comments.module';
import { LikesModule } from './likes/likes.module';
import { TagsModule } from './tags/tags.module';
import { TagsArticlesModule } from './tags-articles/tags-articles.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    UsersModule,
    SubscriptionsModule,
    ArticlesModule,
    CategoriesModule,
    CommentsModule,
    LikesModule,
    TagsModule,
    TagsArticlesModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
