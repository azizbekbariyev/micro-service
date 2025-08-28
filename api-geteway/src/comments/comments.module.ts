import { Module } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CommentsController } from './comments.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'COMMENTS_SERVICE',
        transport: Transport.GRPC,
        options: {
          url: '0.0.0.0:50051',
          package: 'news',
          protoPath: join(__dirname, '../../../proto/news.proto'),
        },
      },
    ])
  ],
  controllers: [CommentsController],
  providers: [CommentsService],
})
export class CommentsModule {}
