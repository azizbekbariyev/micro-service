import { Module } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { ArticlesController } from './articles.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'NEWS_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'news',
          protoPath: join(process.cwd(), '/../proto/news.proto'),
          url: '0.0.0.0:50053',
        }
      }
    ])
  ],
  controllers: [ArticlesController],
  providers: [ArticlesService],
})
export class ArticlesModule {}
