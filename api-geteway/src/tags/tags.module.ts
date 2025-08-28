import { Module } from '@nestjs/common';
import { TagsService } from './tags.service';
import { TagsController } from './tags.controller';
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
        },
      }
    ])
  ],
  controllers: [TagsController],
  providers: [TagsService],
})
export class TagsModule {}
