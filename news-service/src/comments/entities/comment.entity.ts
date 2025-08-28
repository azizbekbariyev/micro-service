import { Article } from "src/articles/entities/article.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('comments')
export class Comment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @Column()
    content: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @Column()
    articleId: number;

    @ManyToOne(() => Article, article => article.comments)
    @JoinColumn({ name: 'articleId' })
    article: Article;
}