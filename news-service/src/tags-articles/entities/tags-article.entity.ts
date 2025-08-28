import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Article } from "src/articles/entities/article.entity";
import { Tag } from "src/tags/entities/tag.entity";

@Entity('tags_articles')
export class TagsArticle {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Tag, tag => tag.tagsArticles, { eager: true })
  @JoinColumn({ name: "tagId" })
  tag: Tag;

  @ManyToOne(() => Article, article => article.tagsArticles, { eager: true })
  @JoinColumn({ name: "articleId" })
  article: Article;
}
