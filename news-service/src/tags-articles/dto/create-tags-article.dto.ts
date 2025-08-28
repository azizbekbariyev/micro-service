import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateTagsArticleDto {
    @IsNumber()
    @IsNotEmpty()
    tagId: number;

    @IsNumber()
    @IsNotEmpty()
    articleId: number;
}
