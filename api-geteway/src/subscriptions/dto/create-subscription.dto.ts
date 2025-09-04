import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsNumber } from "class-validator";

export class CreateSubscriptionDto {
  @ApiProperty({
    description: "ID of the user who subscribes",
    example: 1,
  })
  @IsNumber({}, { message: "User ID must be a number" })
  @IsNotEmpty({ message: "User ID should not be empty" })
  userId: number;

  @ApiProperty({
    description: "ID of the author being subscribed to",
    example: 2,
  })
  @IsNumber({}, { message: "Author ID must be a number" })
  @IsNotEmpty({ message: "Author ID should not be empty" })
  authorId: number;

  @ApiProperty({
    description: "Status of the subscription (active or not)",
    example: true,
  })
  @IsBoolean({ message: "isActive must be a boolean value" })
  @IsNotEmpty({ message: "isActive should not be empty" })
  isActive: boolean;
}