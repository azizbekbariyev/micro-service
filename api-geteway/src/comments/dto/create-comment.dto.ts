import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString } from "class-validator";

export class CreateCommentDto {
  @ApiProperty({
    description: "Content of the comment",
    example: "This article was very helpful!",
  })
  @IsString({ message: "Comment content must be a string" })
  @IsNotEmpty({ message: "Comment content should not be empty" })
  content: string;

  @ApiProperty({
    description: "ID of the article the comment belongs to",
    example: 5,
  })
  @IsInt({ message: "Article ID must be an integer" })
  articleId: number;

  @ApiProperty({
    description: "ID of the user who wrote the comment",
    example: 3,
  })
  @IsInt({ message: "User ID must be an integer" })
  userId: number;
}