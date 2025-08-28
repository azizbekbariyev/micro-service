import { Module } from '@nestjs/common';
import { LikesService } from './likes.service';
import { LikesController } from './likes.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ArticlesModule } from 'src/articles/articles.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Like } from './entities/like.entity';
import { join } from 'path';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_SERVICE',
        transport: Transport.GRPC,
        options: {
          package:'user',
          protoPath:join(__dirname, '../../../proto/user.proto'),
          url: 'user-service:50052',
        }
      }
    ]),
    ArticlesModule,
    TypeOrmModule.forFeature([Like])
  ],
  controllers: [LikesController],
  providers: [LikesService],
})
export class LikesModule {}
