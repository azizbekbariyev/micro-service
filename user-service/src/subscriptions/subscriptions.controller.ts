import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @GrpcMethod('SubscriptionsServiceGrpc', 'CreateSubscription')
  create(data:CreateSubscriptionDto) {
    return this.subscriptionsService.create(data);
  }

  @GrpcMethod('SubscriptionsServiceGrpc', 'GetAllSubscriptions')
  findAll(_:any) {
    return this.subscriptionsService.findAll();
  }

  @GrpcMethod('SubscriptionsServiceGrpc', 'GetSubscription')
  findOne(data:{id:number}) {
    return this.subscriptionsService.findOne(data.id);
  }

  @GrpcMethod('SubscriptionsServiceGrpc', 'UpdateSubscription')
  update(data: { id: number } & UpdateSubscriptionDto) {
    return this.subscriptionsService.update(data.id, data);
  }

  @GrpcMethod('SubscriptionsServiceGrpc', 'DeleteSubscription')
  remove(data:{id:number}) {
    return this.subscriptionsService.remove(data.id);
  }
}
