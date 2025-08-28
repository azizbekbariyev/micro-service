import { Module } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { SubscriptionsController } from './subscriptions.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';

@Module({
  imports: [
    ClientsModule.register([
      {
        name:"SUBSCRIPTIONS_SERVICE",
        transport:Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(process.cwd(), '/../proto/user.proto'),
          url: '0.0.0.0:50052',
        }
      }
    ])
  ],
  controllers: [SubscriptionsController],
  providers: [SubscriptionsService],
})
export class SubscriptionsModule {}
