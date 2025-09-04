import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateLikeDto {
  @ApiProperty({
    description: "ID of the user who liked the article",
    example: 1,
  })
  @IsNumber({}, { message: "User ID must be a number" })
  @IsNotEmpty({ message: "User ID should not be empty" })
  userId: number;

  @ApiProperty({
    description: "ID of the article that was liked",
    example: 10,
  })
  @IsNumber({}, { message: "Article ID must be a number" })
  @IsNotEmpty({ message: "Article ID should not be empty" })
  articleId: number;
}