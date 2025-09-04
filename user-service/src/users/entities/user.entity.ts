import { Subscription } from 'src/subscriptions/entities/subscription.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import * as uuid from 'uuid';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column({
    type: 'enum',
    enum: ['user', 'admin', 'author'],
    default: 'user',
  })
  role: 'user' | 'admin' | 'author';

  @Column()
  hashedPassword: string;

  @Column({ default: false })
  isActive: boolean;

  @Column({ nullable: true })
  hashedRefreshToken: string;

  @Column({ default: uuid.v4() })
  activationLink: string;

  @OneToMany(() => Subscription, (subscription) => subscription.authorId)
  authoredSubscriptions: Subscription[];

  @OneToMany(() => Subscription, (subscription) => subscription.userId)
  subscribedSubscriptions: Subscription[];
}
