import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateCategoryDto {
  @ApiProperty({
    description: "Name of the category",
    example: "Technology",
  })
  @IsString({ message: "Category name must be a string" })
  @IsNotEmpty({ message: "Category name should not be empty" })
  name: string;
}