import { Article } from "src/articles/entities/article.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('likes')
export class Like {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @ManyToOne(() => Article, article => article.likes)
    @JoinColumn({ name: 'articleId' })
    article: Article;
}
