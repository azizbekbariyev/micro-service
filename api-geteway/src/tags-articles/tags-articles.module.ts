import { Module } from '@nestjs/common';
import { TagsArticlesService } from './tags-articles.service';
import { TagsArticlesController } from './tags-articles.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'TAG_ARTICLES_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'news',
          protoPath: join(process.cwd(), '/../proto/news.proto'),
          url: '0.0.0.0:50053',
        },
      },
    ]),
  ],
  controllers: [TagsArticlesController],
  providers: [TagsArticlesService],
})
export class TagsArticlesModule {}
