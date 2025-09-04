import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUserDto {
  @ApiProperty({
    description: "First name of the user",
    example: "John",
  })
  @IsString({ message: "First name must be a string" })
  @IsNotEmpty({ message: "First name should not be empty" })
  firstName: string;

  @ApiProperty({
    description: "Last name of the user",
    example: "Doe",
  })
  @IsString({ message: "Last name must be a string" })
  @IsNotEmpty({ message: "Last name should not be empty" })
  lastName: string;

  @ApiProperty({
    description: "Unique username",
    example: "john_doe",
  })
  @IsString({ message: "Username must be a string" })
  @IsNotEmpty({ message: "Username should not be empty" })
  username: string;

  @ApiProperty({
    description: "Phone number of the user",
    example: "+998939419005",
  })
  @IsString({ message: "Phone must be a string" })
  @IsNotEmpty({ message: "Phone should not be empty" })
  phone: string;

  @ApiProperty({
    description: "Email address of the user",
    example: "john@example.com",
  })
  @IsEmail({}, { message: "Email must be a valid email address" })
  @IsNotEmpty({ message: "Email should not be empty" })
  email: string;

  @ApiProperty({
    description: "Role of the user",
    example: "admin",
  })
  @IsString({ message: "Role must be a string" })
  @IsNotEmpty({ message: "Role should not be empty" })
  role: string;

  @ApiProperty({
    description: "Hashed password of the user",
    example: "$2b$10$XyZabc123456...",
  })
  @IsString({ message: "Password must be a string" })
  @IsNotEmpty({ message: "Password should not be empty" })
  @MinLength(6, { message: "Password must be at least 6 characters long" })
  hashedPassword: string;
}