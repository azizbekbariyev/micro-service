import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateTagsArticleDto {
  @ApiProperty({
    description: "ID of the tag",
    example: 3,
  })
  @IsNumber({}, { message: "Tag ID must be a number" })
  @IsNotEmpty({ message: "Tag ID should not be empty" })
  tagId: number;

  @ApiProperty({
    description: "ID of the article",
    example: 7,
  })
  @IsNumber({}, { message: "Article ID must be a number" })
  @IsNotEmpty({ message: "Article ID should not be empty" })
  articleId: number;
}