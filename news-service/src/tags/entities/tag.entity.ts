import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { TagsArticle } from "src/tags-articles/entities/tags-article.entity";

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => TagsArticle, (tagsArticle) => tagsArticle.tag)
  tagsArticles: TagsArticle[];
}
