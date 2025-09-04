import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateTagDto {
  @ApiProperty({
    description: "Name of the tag",
    example: "Programming",
  })
  @IsString({ message: "Tag name must be a string" })
  @IsNotEmpty({ message: "Tag name should not be empty" })
  name: string;
}