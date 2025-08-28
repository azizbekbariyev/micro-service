import { Inject, Injectable } from '@nestjs/common';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { type ClientGrpc } from '@nestjs/microservices';

interface SubscriptionServiceGrpc{
  CreateSubscription(createSubscriptionDto: CreateSubscriptionDto): Promise<any>;
  GetAllSubscriptions(data:{}): Promise<any>;
  GetSubscription(data: {id: number}): Promise<any>;
  UpdateSubscription(data: { id: number } & UpdateSubscriptionDto): Promise<any>;
  DeleteSubscription(data: {id: number}): Promise<any>;
}

@Injectable()
export class SubscriptionsService {
  private subscriptionService: SubscriptionServiceGrpc

  constructor(
    @Inject('SUBSCRIPTIONS_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.subscriptionService = this.client.getService<SubscriptionServiceGrpc>('SubscriptionsServiceGrpc');
  }

  create(createSubscriptionDto: CreateSubscriptionDto) {
    return this.subscriptionService.CreateSubscription(createSubscriptionDto);
  }

  findAll() {
    return this.subscriptionService.GetAllSubscriptions({});
  }

  findOne(id: number) {
    return this.subscriptionService.GetSubscription({id});
  }

  update(id: number, updateSubscriptionDto: UpdateSubscriptionDto) {
    return this.subscriptionService.UpdateSubscription({id, ...updateSubscriptionDto});
  }

  remove(id: number) {
    return this.subscriptionService.DeleteSubscription({id});
  }
}
