import { User } from 'src/users/entities/user.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column()
  isActive: boolean;

  @Column()
authorId: number;

@Column()
userId: number;


  @ManyToOne(() => User, user => user.authoredSubscriptions)
  @JoinColumn({ name: 'authorId' })
  author: User;

  @ManyToOne(() => User, user => user.subscribedSubscriptions)
  @JoinColumn({ name: 'userId' })
  subscriber: User;
}
