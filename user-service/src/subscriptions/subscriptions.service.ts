import { Injectable } from '@nestjs/common';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/users.service';
import { Subscription } from './entities/subscription.entity';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private subscriptionRepository: Repository<Subscription>,
    private readonly usersService: UsersService,
  ) {}

  async create(createSubscriptionDto: CreateSubscriptionDto) {
    const { user } = await this.usersService.findOne(
      createSubscriptionDto.userId,
    );
    if (!user) {
      throw new Error('User not found');
    } else if (user.role === 'author') {
      throw new Error('User is an author');
    }
    const { user: author } = await this.usersService.findOne(
      createSubscriptionDto.authorId,
    );
    if (!author) {
      throw new Error('Author not found');
    } else if (author.role !== 'author') {
      throw new Error('User is not an author');
    }
    const subscription = this.subscriptionRepository.create(
      createSubscriptionDto,
    );
    const savedSubscription =
      await this.subscriptionRepository.save(subscription);
    console.log('Subscription', savedSubscription);
    return { savedSubscription };
  }

  async findAll() {
    const subscriptions = await this.subscriptionRepository.find({});
    return { subscriptions };
  }

  async findOne(id: number) {
    const subscription = await this.subscriptionRepository.findOne({
      where: { id },
    });
    return { subscription };
  }

  async update(id: number, updateSubscriptionDto: UpdateSubscriptionDto) {
    if (updateSubscriptionDto.authorId) {
      const autor = await this.usersService.findOne(
        updateSubscriptionDto.authorId,
      );
      if (autor.user && autor.user.role !== 'author') {
        throw new Error('User is not an author');
      }
    }
    if (updateSubscriptionDto.userId) {
      const user = await this.usersService.findOne(
        updateSubscriptionDto.userId,
      );
      if (user.user && user.user.role === 'author') {
        throw new Error('User is an author');
      }
    }
    const subscription = await this.subscriptionRepository.update(
      id,
      updateSubscriptionDto,
    );
    return { subscription };
  }

  async remove(id: number) {
    await this.subscriptionRepository.delete(id);
    return { id };
  }
}
