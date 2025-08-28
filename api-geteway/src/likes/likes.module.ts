import { Module } from '@nestjs/common';
import { LikesService } from './likes.service';
import { LikesController } from './likes.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'LIKES_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'news',
          protoPath: join(process.cwd(), '/../proto/news.proto'),
          url: '0.0.0.0:50053',
        },
      },
    ])
  ],
  controllers: [LikesController],
  providers: [LikesService],
})
export class LikesModule {}
