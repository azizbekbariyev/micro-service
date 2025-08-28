import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateCommentDto {
    @IsNumber()
    @IsNotEmpty()
    userId: number;

    @IsNumber()
    @IsNotEmpty()
    content: string;

    @IsNumber()
    @IsNotEmpty()
    articleId: number;
    
    createdAt?: Date;
}
