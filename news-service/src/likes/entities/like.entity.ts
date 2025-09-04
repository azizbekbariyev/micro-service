import { Article } from "src/articles/entities/article.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('likes')
export class Like {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @Column()
    articleId: number;

    @ManyToOne(() => Article, article => article.likes)
    article: Article;
}
