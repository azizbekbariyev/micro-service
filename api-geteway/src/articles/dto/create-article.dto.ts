import { IsString, IsNotEmpty, IsInt, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateArticleDto {
  @ApiProperty({
    description: "Title of the article",
    example: "Building a REST API with NestJS",
  })
  @IsString({ message: "Title must be a string" })
  @IsNotEmpty({ message: "Title should not be empty" })
  @MinLength(3, { message: "Title must be at least 3 characters long" })
  title: string;

  @ApiProperty({
    description: "Content of the article",
    example: "In this article, we will learn how to build a REST API using NestJS...",
  })
  @IsString({ message: "Content must be a string" })
  @IsNotEmpty({ message: "Content should not be empty" })
  content: string;

  @ApiProperty({
    description: "ID of the author",
    example: 1,
  })
  @IsInt({ message: "Author ID must be an integer" })
  authorId: number;

  @ApiProperty({
    description: "ID of the category",
    example: 2,
  })
  @IsInt({ message: "Category ID must be an integer" })
  categoryId: number;
}
