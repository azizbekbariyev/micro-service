import { IsNumber, IsString } from "class-validator";
import { PrimaryGeneratedColumn } from "typeorm";

export class CreateArticleDto {
    @PrimaryGeneratedColumn()
    id: number;

    @IsString()
    title: string;

    @IsString()
    content: string;

    @IsNumber()
    authorId: number;

    @IsNumber()
    categoryId: number
}
